import http.cookiejar
import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlsplit
from urllib.request import HTTPCookieProcessor, Request, build_opener
from unittest.mock import patch

import server as app


class FakeApiResponse:
    def __init__(self, request):
        self.request = request

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def read(self):
        country = parse_qs(urlsplit(self.request.full_url).query)["country"][0]
        institutions = {
            (country_name, name): {
                "name": name,
                "country": country_name,
                "domains": ["example.edu"],
            }
            for recommendations in app.UNIVERSITIES_BY_CHOICE.values()
            for country_name, name, _, _ in recommendations
        }
        return json.dumps(
            [
                institution
                for (country_name, _), institution in institutions.items()
                if country_name == country
            ]
        ).encode("utf-8")


class WebsiteServerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp_directory = tempfile.TemporaryDirectory()
        app.DB_PATH = Path(cls.temp_directory.name) / "test.sqlite3"
        app.init_db()
        cls.httpd = app.ThreadingHTTPServer(("127.0.0.1", 0), app.AppHandler)
        cls.thread = threading.Thread(target=cls.httpd.serve_forever, daemon=True)
        cls.thread.start()
        cls.base_url = f"http://127.0.0.1:{cls.httpd.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.httpd.shutdown()
        cls.httpd.server_close()
        cls.thread.join(timeout=3)
        cls.temp_directory.cleanup()

    def setUp(self):
        self.opener = build_opener(HTTPCookieProcessor(http.cookiejar.CookieJar()))
        self.email = f"user-{threading.get_ident()}-{id(self)}@example.com"

    def request_json(self, path, method="GET", payload=None):
        data = json.dumps(payload).encode("utf-8") if payload is not None else None
        request = Request(
            self.base_url + path,
            data=data,
            headers={"Content-Type": "application/json"},
            method=method,
        )
        try:
            with self.opener.open(request, timeout=3) as response:
                return response.status, json.loads(response.read())
        except HTTPError as error:
            with error:
                return error.code, json.loads(error.read())

    def create_account(self):
        status, response = self.request_json(
            "/api/register",
            "POST",
            {"email": self.email, "password": "secure-test-password"},
        )
        self.assertEqual(status, 200)
        self.assertEqual(response["user"]["email"], self.email)
        self.assertTrue(response["token"])
        self.token = response["token"]

    def test_bearer_token_works_without_a_session_cookie(self):
        self.create_account()
        request = Request(
            self.base_url + "/api/me",
            headers={
                "Authorization": f"Bearer {self.token}",
                "Origin": "https://luukasneeme.github.io",
            },
        )

        with build_opener().open(request, timeout=3) as response:
            data = json.loads(response.read())
            self.assertEqual(
                response.headers.get("Access-Control-Allow-Origin"),
                "https://luukasneeme.github.io",
            )

        self.assertEqual(data["user"]["email"], self.email)

    def test_pages_origin_can_make_authenticated_api_requests(self):
        self.create_account()
        request = Request(
            self.base_url + "/api/me",
            headers={
                "Origin": "https://luukasneeme.github.io",
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "authorization,content-type",
            },
            method="OPTIONS",
        )

        with self.opener.open(request, timeout=3) as response:
            self.assertEqual(response.status, 204)
            self.assertEqual(
                response.headers.get("Access-Control-Allow-Origin"),
                "https://luukasneeme.github.io",
            )
            self.assertIn("Authorization", response.headers.get("Access-Control-Allow-Headers"))
            self.assertIsNone(response.headers.get("Access-Control-Allow-Credentials"))

    def test_registration_login_and_saved_choices_persist(self):
        self.create_account()
        status, choices = self.request_json("/api/choices")
        self.assertEqual(status, 200)
        self.assertEqual(choices["choices"], [])

        status, saved = self.request_json(
            "/api/choices",
            "PUT",
            {"choices": ["informatics", "design"]},
        )
        self.assertEqual(status, 200)
        self.assertEqual(set(saved["choices"]), {"informatics", "design"})

        self.request_json("/api/logout", "POST", {})
        status, _ = self.request_json("/api/choices")
        self.assertEqual(status, 401)

        status, _ = self.request_json(
            "/api/login",
            "POST",
            {"email": self.email, "password": "secure-test-password"},
        )
        self.assertEqual(status, 200)
        status, choices = self.request_json("/api/choices")
        self.assertEqual(status, 200)
        self.assertEqual(set(choices["choices"]), {"informatics", "design"})

    def test_new_study_choices_can_be_saved(self):
        self.create_account()
        new_choices = [
            "law",
            "education",
            "environment",
            "communication",
            "data-science",
            "architecture",
            "veterinary",
            "social-work",
            "tourism",
        ]

        status, response = self.request_json(
            "/api/choices",
            "PUT",
            {"choices": new_choices},
        )

        self.assertEqual(status, 200)
        self.assertEqual(set(response["choices"]), set(new_choices))

    def test_university_search_requires_saved_choices(self):
        self.create_account()
        status, response = self.request_json("/api/universities")
        self.assertEqual(status, 400)
        self.assertIn("Salvesta", response["error"])

    def test_university_search_uses_public_hipo_api_without_a_key(self):
        self.create_account()
        self.request_json("/api/choices", "PUT", {"choices": ["informatics"]})
        requests = []

        def fake_urlopen(request, timeout):
            requests.append(request)
            self.assertEqual(timeout, 10)
            return FakeApiResponse(request)

        with patch("server.urlopen", side_effect=fake_urlopen):
            status, response = self.request_json("/api/universities")

        self.assertEqual(status, 200)
        self.assertEqual(len(response["universities"]), 4)
        self.assertTrue(all(request.full_url.startswith("http://universities.hipolabs.com/search?") for request in requests))
        countries = {parse_qs(urlsplit(request.full_url).query)["country"][0] for request in requests}
        self.assertEqual(countries, {"Estonia", "Finland", "Netherlands"})
        self.assertEqual(response["universities"][0]["website"], "https://example.edu")
        self.assertEqual(response["universities"][0]["matchedChoices"], ["Informaatika"])
        self.assertIn("Hipo", response["source"])

    def test_university_recommendations_are_specific_to_each_major(self):
        self.create_account()
        recommendations_by_choice = {}

        with patch("server.urlopen", side_effect=lambda request, timeout: FakeApiResponse(request)):
            for choice in ("informatics", "law"):
                self.request_json("/api/choices", "PUT", {"choices": [choice]})
                status, response = self.request_json("/api/universities")
                self.assertEqual(status, 200)
                recommendations_by_choice[choice] = {
                    university["name"]
                    for university in response["universities"]
                }

        self.assertIn("Delft University of Technology", recommendations_by_choice["informatics"])
        self.assertNotIn("Leiden University", recommendations_by_choice["informatics"])
        self.assertIn("Leiden University", recommendations_by_choice["law"])
        self.assertNotIn("Delft University of Technology", recommendations_by_choice["law"])
        for recommendations in app.UNIVERSITIES_BY_CHOICE.values():
            countries = {country for country, _, _, _ in recommendations}
            self.assertIn("Estonia", countries)
            self.assertTrue(countries - {"Estonia"})

    def test_invalid_choice_ids_are_rejected(self):
        self.create_account()
        status, response = self.request_json(
            "/api/choices",
            "PUT",
            {"choices": ["not-a-real-program"]},
        )
        self.assertEqual(status, 400)
        self.assertIn("korrektne", response["error"])

    def test_only_site_assets_are_served(self):
        for path in (
            "/.env",
            "/server.py",
            "/package-lock.json",
            "/data/choices.sqlite3",
            "/render.yaml",
            "/requirements.txt",
            "/node_modules/bootstrap/dist/css/bootstrap.min.css",
        ):
            request = Request(self.base_url + path)
            with self.assertRaises(HTTPError) as error:
                self.opener.open(request, timeout=3)
            with error.exception:
                self.assertEqual(error.exception.code, 404)

        with self.opener.open(self.base_url + "/styles.css") as response:
            self.assertEqual(response.status, 200)
            self.assertEqual(response.headers.get_content_type(), "text/css")
            self.assertGreater(len(response.read(500)), 0)

        with self.opener.open(self.base_url + "/supabase-config.js") as response:
            self.assertEqual(response.status, 200)
            self.assertEqual(response.headers.get_content_type(), "text/javascript")

    def test_homepage_leads_with_the_four_next_step_choices(self):
        with self.opener.open(self.base_url + "/") as response:
            page = response.read().decode("utf-8")
        choice_grid = page.index('class="choice-grid"')
        university_section = page.index('id="valikud"')
        self.assertLess(choice_grid, university_section)
        for target in ("#valikud", "#path-vocational", "#path-gap-year", "#path-work"):
            self.assertIn(f'href="{target}"', page)
        self.assertIn('data-open-path="path-vocational"', page)
        self.assertIn('id="vocational-dialog"', page)
        self.assertIn('id="environment-video-popup"', page)
        self.assertIn("Mida teha pärast gümnaasiumit?", page)
        self.assertIn("Muud võimalused", page)
        self.assertNotIn('class="brand"', page)
        for unnecessary_text in ("TEEJUHT / 2026", "JÄRGMINE PEATÜKK", "EST. 2026"):
            self.assertNotIn(unnecessary_text, page)
        self.assertIn('href="styles.css?', page)
        self.assertIn('src="supabase-config.js?', page)
        self.assertIn("supabase-js@2/dist/umd/supabase.js", page)
        self.assertNotIn("cdn.jsdelivr.net/npm/bootstrap", page)


if __name__ == "__main__":
    unittest.main()
