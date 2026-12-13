# Mis järgmiseks?

Eestikeelne teejuht pärast gümnaasiumi. Kasutajad saavad e-posti ja parooliga konto luua,
erialavalikuid SQLite'i salvestada ning oma valikute põhjal ülikoole otsida.

## Käivitamine

Vaja on Python 3 ja Node.js. Installi Bootstrap ning käivita server projekti kaustas:

```sh
npm install
npm start
```

Seejärel ava [http://localhost:8000](http://localhost:8000). Konto ja salvestatud valikud jäävad
`data/choices.sqlite3` faili alles ka pärast serveri taaskäivitamist.

## Ülikoolide API

Ülikoolide nimed, riigid ja veebidomeenid tulevad Hipo avalikust, tasuta
[University Domains and Names API-st](https://github.com/Hipo/university-domains-list), mis ei vaja võtit.
Soovitused koostatakse valitud erialade kaupa ning nende hulgas on Eesti ja välismaa ülikoole.
Sobivus on saidi käsitsi koostatud soovitus, mitte API paremusjärjestus ega kinnitus konkreetse
õppekava kohta. Kontrolli alati õppekeelt, vastuvõtutingimusi ja õppekava ülikooli enda veebilehelt.

Avalikuks kasutuseks seadista HTTPS-i taga `COOKIE_SECURE=1` ning kasuta sobivat hostitud
andmebaasi ja serverit.

## Testid

```sh
npm test
```