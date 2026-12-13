import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from http.cookies import CookieError, SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent


def load_env_file():
    env_file = ROOT / ".env"
    if not env_file.exists():
        return
    for line_number, raw_line in enumerate(env_file.read_text(encoding="utf-8").splitlines(), start=1):
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        if "=" not in line:
            raise ValueError(f".env rida {line_number} peab sisaldama võrdusmärki.")
        name, value = line.split("=", 1)
        name = name.strip()
        if not name.isidentifier():
            raise ValueError(f".env real {line_number} on vigane muutuja nimi.")
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in {"'", '"'}:
            value = value[1:-1]
        os.environ.setdefault(name, value)


load_env_file()
DB_PATH = Path(os.environ.get("DATABASE_PATH", ROOT / "data" / "choices.sqlite3"))
SESSION_COOKIE = "next_step_session"
SESSION_SECONDS = 60 * 60 * 24 * 14
PASSWORD_MIN_LENGTH = 10
PASSWORD_MAX_LENGTH = 1024
CHOICES = {
    "informatics": "Informaatika",
    "robotics": "Robootika ja mehhatroonika",
    "psychology": "Psühholoogia",
    "design": "Disain ja innovatsioon",
    "medicine": "Arstiteadus",
    "law": "Õigusteadus",
    "education": "Õpetajakoolitus",
    "environment": "Keskkonnateadused",
    "communication": "Ajakirjandus ja kommunikatsioon",
    "data-science": "Andmeteadus",
    "architecture": "Arhitektuur",
    "veterinary": "Loomaarstiteadus",
    "social-work": "Sotsiaaltöö",
    "tourism": "Turism ja hotellimajandus",
    "business": "Majandus ja ettevõtlus",
}
UNIVERSITIES_BY_CHOICE = {
    "informatics": [
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Uuri arvutiteaduse, tarkvaraarenduse ja informaatika õppekavasid."),
        ("Estonia", "Tallinn University of Technology", "TalTech", "TalTechis on tehnoloogia, IT ja arvutisüsteemidega seotud õppesuunad."),
        ("Finland", "Aalto University", "Aalto Ülikool", "Aalto tehnoloogia- ja arvutiteaduse õpe võib sinu huviga sobida."),
        ("Netherlands", "Delft University of Technology", "Delfti Tehnikaülikool", "Delftis saad uurida arvutiteaduse ja tehnoloogia õppevõimalusi."),
    ],
    "robotics": [
        ("Estonia", "Tallinn University of Technology", "TalTech", "Uuri TalTechi robootika, mehhatroonika ja automaatikaga seotud õppekavasid."),
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis leidub tehnoloogia- ja arvutiteaduse suundi, mis toetavad robootikaõpinguid."),
        ("Finland", "Aalto University", "Aalto Ülikool", "Aalto tehnoloogia- ja inseneeriaõpe võib robootikahuviga sobida."),
        ("Netherlands", "University of Twente", "Twente Ülikool", "Twente tehnoloogia- ja inseneeriaõpe pakub robootikaga seotud võimalusi."),
    ],
    "psychology": [
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Uuri psühholoogia ja käitumisteadustega seotud õppekavasid."),
        ("Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis saad uurida psühholoogia ja sotsiaalteaduste võimalusi."),
        ("Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikool pakub psühholoogia ja käitumisteaduste õppevõimalusi."),
        ("Netherlands", "Leiden University", "Leideni Ülikool", "Leidenis saad uurida psühholoogia ja ühiskonnateaduste õppekavasid."),
    ],
    "design": [
        ("Estonia", "Estonian Academy of Arts", "Eesti Kunstiakadeemia", "EKA kunsti-, disaini- ja ruumiloome õppesuunad haakuvad sinu valikuga."),
        ("Finland", "Aalto University", "Aalto Ülikool", "Aalto disaini- ja kunstivaldkonna õpe võib sinu loovate huvidega sobida."),
        ("United Kingdom", "University of the Arts London", "Londoni Kunstiülikool", "Uuri Londoni Kunstiülikooli kunsti- ja disainiõppe võimalusi."),
    ],
    "medicine": [
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saab õppida arstiteadust ja terviseteadusi."),
        ("Sweden", "Uppsala University", "Uppsala Ülikool", "Uppsala Ülikoolis on meditsiini ja terviseteadustega seotud õppe- ja teadussuunad."),
        ("Denmark", "University of Copenhagen", "Kopenhaageni Ülikool", "Uuri Kopenhaageni Ülikooli meditsiini- ja terviseteaduste võimalusi."),
    ],
    "law": [
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis on õigusteaduse õppekavad."),
        ("Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikooli õigusteaduse õpe võib sinu valikuga sobida."),
        ("Netherlands", "Leiden University", "Leideni Ülikool", "Leidenis saad uurida õigusteaduse ja rahvusvahelise õiguse õppesuundi."),
    ],
    "education": [
        ("Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis on õpetajakoolituse ja haridusteaduste õppesuunad."),
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikool pakub õpetajakoolituse ja haridusteaduste võimalusi."),
        ("Finland", "University of Jyväskylä", "Jyväskylä Ülikool", "Jyväskylä Ülikoolis saad uurida õpetajakoolituse ja hariduse õppekavasid."),
    ],
    "environment": [
        ("Estonia", "Estonian University of Life Sciences", "Eesti Maaülikool", "Eesti Maaülikoolis on keskkonna- ja loodusteadustega seotud õppesuunad."),
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Uuri Tartu Ülikooli keskkonna- ja loodusteaduste õppekavasid."),
        ("Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikoolis leidub keskkonna- ja loodusteaduste õppesuundi."),
        ("Netherlands", "Wageningen University", "Wageningeni Ülikool", "Wageningen keskendub muu hulgas keskkonna, looduse ja kestliku arenguga seotud õppele."),
    ],
    "communication": [
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saad uurida ajakirjanduse ja kommunikatsiooni õppekavasid."),
        ("Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis on meedia ja kommunikatsiooniga seotud õppesuunad."),
        ("Netherlands", "University of Amsterdam", "Amsterdami Ülikool", "Amsterdami Ülikool pakub meedia- ja kommunikatsiooniteaduste õppesuundi."),
        ("United Kingdom", "University of the Arts London", "Londoni Kunstiülikool", "Uuri meedia, kommunikatsiooni ja loovtööga seotud õppevõimalusi."),
    ],
    "data-science": [
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saad uurida andmeteaduse ja arvutiteaduse õppekavasid."),
        ("Estonia", "Tallinn University of Technology", "TalTech", "TalTechis leidub andmeanalüüsi ja IT-ga seotud õppesuunad."),
        ("Finland", "Aalto University", "Aalto Ülikool", "Aalto tehnoloogia- ja andmeteaduse õpe võib sinu valikuga sobida."),
        ("Netherlands", "Delft University of Technology", "Delfti Tehnikaülikool", "Delftis saad uurida andmeteaduse ja arvutiteaduse õppesuundi."),
    ],
    "architecture": [
        ("Estonia", "Estonian Academy of Arts", "Eesti Kunstiakadeemia", "EKA-s saab õppida arhitektuuri ja ruumiloomega seotud erialasid."),
        ("Finland", "Aalto University", "Aalto Ülikool", "Aalto arhitektuuri- ja disainiõpe võib sinu huvidega sobida."),
        ("Netherlands", "Delft University of Technology", "Delfti Tehnikaülikool", "Delftis saad uurida arhitektuuri ja ehitatud keskkonnaga seotud õppekavasid."),
    ],
    "veterinary": [
        ("Estonia", "Estonian University of Life Sciences", "Eesti Maaülikool", "Eesti Maaülikoolis saab õppida loomaarstiteadust."),
        ("Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikoolis on veterinaarmeditsiini õppe- ja teadussuunad."),
        ("Denmark", "University of Copenhagen", "Kopenhaageni Ülikool", "Uuri Kopenhaageni Ülikooli veterinaaria ja loomateaduste võimalusi."),
    ],
    "social-work": [
        ("Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis saad uurida sotsiaaltöö ja sotsiaalteaduste õppekavasid."),
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis on sotsiaalteaduste ja ühiskonna uurimise õppesuunad."),
        ("Finland", "University of Jyväskylä", "Jyväskylä Ülikool", "Jyväskylä Ülikoolis saad uurida sotsiaalteaduste ja sotsiaaltööga seotud õpinguid."),
    ],
    "tourism": [
        ("Estonia", "University of Tartu", "Tartu Ülikooli Pärnu kolledž", "Pärnu kolledžis on turismi- ja teenusemajandusega seotud õppevõimalused."),
        ("Netherlands", "NHTV Breda University of Professional Education", "Breda Rakenduskõrgkool", "Breda kõrgkool keskendub muu hulgas turismi- ja vabaajamajanduse õppele."),
        ("United Kingdom", "University of Surrey", "Surrey Ülikool", "Uuri Surrey Ülikooli turismi- ja hotellimajanduse õppevõimalusi."),
    ],
    "business": [
        ("Estonia", "Tallinn University of Technology", "TalTech", "TalTechis on majanduse, ettevõtluse ja juhtimisega seotud õppesuunad."),
        ("Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saad uurida majanduse ja ettevõtluse õppekavasid."),
        ("Finland", "Aalto University", "Aalto Ülikool", "Aalto majanduse ja ettevõtluse õppesuunad võivad sinu valikuga sobida."),
        ("Denmark", "Copenhagen Business School", "Kopenhaageni Ärikool", "Kopenhaageni Ärikool pakub äri- ja juhtimisvaldkonna õppevõimalusi."),
    ],
}


@contextmanager
def connect_db():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def init_db():
    with connect_db() as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY,
                email TEXT NOT NULL UNIQUE,
                password_salt BLOB NOT NULL,
                password_hash BLOB NOT NULL,
                created_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token_hash TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                expires_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS saved_choices (
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                choice_id TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                PRIMARY KEY (user_id, choice_id)
            );
            """
        )


def hash_password(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    password_hash = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=2**14, r=8, p=1)
    return salt, password_hash


def valid_email(email):
    return isinstance(email, str) and len(email) <= 254 and re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email) is not None


def session_token_from_request(handler):
    authorization = handler.headers.get("Authorization", "")
    if authorization.lower().startswith("bearer "):
        return authorization[7:].strip() or None

    cookie = SimpleCookie()
    try:
        cookie.load(handler.headers.get("Cookie", ""))
    except CookieError:
        return None
    morsel = cookie.get(SESSION_COOKIE)
    return morsel.value if morsel else None


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path):
        public_files = {
            "/": "index.html",
            "/index.html": "index.html",
            "/styles.css": "styles.css",
            "/supabase-config.js": "supabase-config.js",
            "/app.js": "app.js",
            "/node_modules/bootstrap/dist/css/bootstrap.min.css": "node_modules/bootstrap/dist/css/bootstrap.min.css",
        }
        relative_path = public_files.get(urlsplit(path).path)
        if relative_path is None:
            return str(ROOT / "__not_public__")
        return str(ROOT / relative_path)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        allowed_origins = {
            origin.strip()
            for origin in os.environ.get(
                "ALLOWED_ORIGINS",
                "https://luukasneeme.github.io",
            ).split(",")
            if origin.strip()
        }
        origin = self.headers.get("Origin")
        if origin in allowed_origins:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
            self.send_header("Vary", "Origin")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def send_json(self, status, payload, headers=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if headers:
            for name, value in headers:
                self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise ValueError("Päringu sisu pikkus ei ole korrektne.") from None
        if length < 1 or length > 10_000:
            raise ValueError("Päringu sisu puudub või on liiga suur.")
        try:
            payload = json.loads(self.rfile.read(length))
        except (json.JSONDecodeError, UnicodeDecodeError):
            raise ValueError("Päring peab sisaldama korrektset JSON-i.") from None
        if not isinstance(payload, dict):
            raise ValueError("Päringu sisu peab olema JSON-objekt.")
        return payload

    def current_user(self):
        token = session_token_from_request(self)
        if not token:
            return None
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        now = int(time.time())
        with connect_db() as connection:
            row = connection.execute(
                """SELECT users.id, users.email
                   FROM sessions JOIN users ON users.id = sessions.user_id
                   WHERE sessions.token_hash = ? AND sessions.expires_at > ?""",
                (token_hash, now),
            ).fetchone()
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (now,))
        return dict(row) if row else None

    def set_session_cookie(self, token, max_age=SESSION_SECONDS):
        secure = "; Secure" if os.environ.get("COOKIE_SECURE") == "1" else ""
        return (
            "Set-Cookie",
            f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age={max_age}{secure}",
        )

    def create_session(self, user_id):
        token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        with connect_db() as connection:
            connection.execute(
                "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
                (token_hash, user_id, int(time.time()) + SESSION_SECONDS),
            )
        return token

    def do_GET(self):
        parsed = urlsplit(self.path)
        if parsed.path == "/api/me":
            user = self.current_user()
            self.send_json(200, {"user": {"email": user["email"]} if user else None})
            return
        if parsed.path == "/api/choices":
            user = self.current_user()
            if not user:
                self.send_json(401, {"error": "Valikute salvestamiseks logi sisse."})
                return
            with connect_db() as connection:
                choices = connection.execute(
                    "SELECT choice_id FROM saved_choices WHERE user_id = ? ORDER BY created_at, choice_id",
                    (user["id"],),
                ).fetchall()
            self.send_json(200, {"choices": [row["choice_id"] for row in choices]})
            return
        if parsed.path == "/api/universities":
            self.handle_universities()
            return
        if parsed.path.startswith("/api/"):
            self.send_json(404, {"error": "Sellist API aadressi ei ole."})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlsplit(self.path)
        if parsed.path not in {"/api/register", "/api/login", "/api/logout"}:
            self.send_json(404, {"error": "Sellist API aadressi ei ole."})
            return
        try:
            payload = self.read_json()
        except ValueError as error:
            self.send_json(400, {"error": str(error)})
            return

        if parsed.path == "/api/logout":
            token = session_token_from_request(self)
            if token:
                token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
                with connect_db() as connection:
                    connection.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash,))
            self.send_json(
                200,
                {"ok": True},
                [self.set_session_cookie("", 0)],
            )
            return

        email = payload.get("email", "")
        password = payload.get("password", "")
        if not valid_email(email):
            self.send_json(400, {"error": "Sisesta korrektne e-posti aadress."})
            return
        if not isinstance(password, str) or not PASSWORD_MIN_LENGTH <= len(password) <= PASSWORD_MAX_LENGTH:
            self.send_json(400, {"error": f"Parool peab olema {PASSWORD_MIN_LENGTH}–{PASSWORD_MAX_LENGTH} märki pikk."})
            return
        email = email.strip().lower()

        if parsed.path == "/api/register":
            salt, password_hash = hash_password(password)
            try:
                with connect_db() as connection:
                    cursor = connection.execute(
                        "INSERT INTO users (email, password_salt, password_hash, created_at) VALUES (?, ?, ?, ?)",
                        (email, salt, password_hash, int(time.time())),
                    )
                    user_id = cursor.lastrowid
            except sqlite3.IntegrityError:
                self.send_json(409, {"error": "Selle e-postiga konto on juba olemas. Logi sisse."})
                return
        else:
            with connect_db() as connection:
                user = connection.execute(
                    "SELECT id, password_salt, password_hash FROM users WHERE email = ?",
                    (email,),
                ).fetchone()
            if not user:
                self.send_json(401, {"error": "E-post või parool ei klapi."})
                return
            _, password_hash = hash_password(password, user["password_salt"])
            if not hmac.compare_digest(password_hash, user["password_hash"]):
                self.send_json(401, {"error": "E-post või parool ei klapi."})
                return
            user_id = user["id"]

        token = self.create_session(user_id)
        self.send_json(
            200,
            {"user": {"email": email}, "token": token},
            [self.set_session_cookie(token)],
        )

    def do_PUT(self):
        if urlsplit(self.path).path != "/api/choices":
            self.send_json(404, {"error": "Sellist API aadressi ei ole."})
            return
        user = self.current_user()
        if not user:
            self.send_json(401, {"error": "Valikute salvestamiseks logi sisse."})
            return
        try:
            payload = self.read_json()
        except ValueError as error:
            self.send_json(400, {"error": str(error)})
            return
        choices = payload.get("choices")
        if (
            not isinstance(choices, list)
            or len(choices) > len(CHOICES)
            or any(not isinstance(choice, str) or choice not in CHOICES for choice in choices)
            or len(set(choices)) != len(choices)
        ):
            self.send_json(400, {"error": "Valikute nimekiri ei ole korrektne."})
            return
        with connect_db() as connection:
            connection.execute("DELETE FROM saved_choices WHERE user_id = ?", (user["id"],))
            connection.executemany(
                "INSERT INTO saved_choices (user_id, choice_id, created_at) VALUES (?, ?, ?)",
                [(user["id"], choice, int(time.time())) for choice in choices],
            )
        self.send_json(200, {"choices": choices})

    def handle_universities(self):
        user = self.current_user()
        if not user:
            self.send_json(401, {"error": "Ülikoolisoovituste vaatamiseks logi sisse."})
            return

        with connect_db() as connection:
            selected = connection.execute(
                "SELECT choice_id FROM saved_choices WHERE user_id = ?",
                (user["id"],),
            ).fetchall()
        selected_ids = {row["choice_id"] for row in selected}
        if not selected_ids:
            self.send_json(400, {"error": "Salvesta esmalt vähemalt üks erialavalik."})
            return

        targets = {}
        for choice_id in sorted(selected_ids):
            label = CHOICES[choice_id]
            for country, english_name, local_name, reason in UNIVERSITIES_BY_CHOICE[choice_id]:
                key = (country, re.sub(r"\s+", " ", english_name.strip()).casefold())
                recommendation = targets.setdefault(
                    key,
                    {"localName": local_name, "reasons": [], "matchedChoices": []},
                )
                if reason not in recommendation["reasons"]:
                    recommendation["reasons"].append(reason)
                if label not in recommendation["matchedChoices"]:
                    recommendation["matchedChoices"].append(label)

        countries = sorted({country for country, _ in targets})

        def fetch_country(country):
            request = Request(
                f"http://universities.hipolabs.com/search?{urlencode({'country': country})}",
                headers={"Accept": "application/json"},
            )
            with urlopen(request, timeout=10) as response:
                data = json.loads(response.read())
            if not isinstance(data, list):
                raise ValueError("Ülikoolide andme-API tagastas ootamatu vastuse.")
            return country, data

        try:
            with ThreadPoolExecutor(max_workers=min(6, len(countries))) as executor:
                country_data = dict(executor.map(fetch_country, countries))
        except HTTPError as error:
            self.send_json(502, {"error": f"Ülikoolide andme-API vastas veaga (HTTP {error.code})."})
            return
        except (URLError, TimeoutError, OSError):
            self.send_json(502, {"error": "Ülikoolide andme-API ei ole praegu kättesaadav. Proovi hiljem uuesti."})
            return
        except (json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(502, {"error": "Ülikoolide andme-API tagastas vigase vastuse."})
            return
        except ValueError as error:
            self.send_json(502, {"error": str(error)})
            return

        institutions_by_country = {}
        for country, data in country_data.items():
            institutions_by_country[country] = {
                re.sub(r"\s+", " ", item["name"].strip()).casefold(): item
                for item in data
                if isinstance(item, dict)
                and isinstance(item.get("name"), str)
                and item.get("country") == country
            }

        results = []
        for (country, english_name), recommendation in targets.items():
            institution = institutions_by_country[country].get(english_name)
            if not institution:
                continue
            domains = institution.get("domains", [])
            website = ""
            if isinstance(domains, list):
                for domain in domains:
                    if isinstance(domain, str) and re.fullmatch(r"[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?", domain):
                        website = f"https://{domain.lower()}"
                        break
            results.append(
                {
                    "name": institution["name"],
                    "localName": recommendation["localName"],
                    "city": "",
                    "country": country,
                    "website": website,
                    "why": " ".join(recommendation["reasons"]),
                    "matchedChoices": recommendation["matchedChoices"],
                }
            )

        self.send_json(
            200,
            {
                "universities": results,
                "source": "Hipo University Domains and Names API",
                "sourceUrl": "https://github.com/Hipo/university-domains-list",
                "note": "Koolide nimed, riigid ja veebidomeenid pärinevad Hipo avalikust andmestikust. Erialade sobivused on teemade järgi koostatud soovitused, mitte API paremusjärjestus ega kinnitus konkreetse õppekava kohta. Kontrolli alati õppekeelt, vastuvõtutingimusi ja õppekava kooli enda veebilehelt.",
            },
        )


def main():
    init_db()
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer((host, port), AppHandler)
    print(f"Mis järgmiseks? server töötab: http://localhost:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer suletakse.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
