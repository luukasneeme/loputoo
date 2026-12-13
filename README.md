# Mis järgmiseks?

Eestikeelne teejuht pärast gümnaasiumi. Kasutajad saavad e-posti ja parooliga konto luua,
erialavalikuid SQLite'i salvestada ning oma valikute põhjal ülikoole otsida.

## Käivitamine

Vaja on Python 3 ja Node.js. Käivita server projekti kaustas:

```sh
npm install
npm start
```

Seejärel ava [http://localhost:8000](http://localhost:8000). Konto ja salvestatud valikud jäävad
`data/choices.sqlite3` faili alles ka pärast serveri taaskäivitamist.

## GitHub Pages ja API

GitHub Pages avaldab staatilise kasutajaliidese aadressil
[luukasneeme.github.io/loputoo](https://luukasneeme.github.io/loputoo/). Kontod, valikute
sünkroonimine ja soovituste API töötavad eraldi Python-serveris.

Serveri saab Renderis käivitada repositooriumi `render.yaml` Blueprinti abil. Blueprint loob API
teenuse ja 1 GB püsiketta SQLite'i andmebaasile. Renderi serveri- ja kettatasu võib rakenduda;
vaata hinda Renderi juhtpaneelilt enne teenuse loomise kinnitamist.

[Käivita Blueprint Renderis](https://render.com/deploy?repo=https://github.com/luukasneeme/loputoo).

Vaikimisi ootab kasutajaliides API aadressi `https://loputoo-api.onrender.com`, mis vastab
Blueprinti teenuse nimele. Kui Render annab teise aadressi, uuenda `api-config.js` väärtust
`apiBaseUrl` ja lükka muudatus GitHubi. CORS on piiratud GitHub Pagesi päritolule.

Ülikoolide nimed, riigid ja veebidomeenid tulevad Hipo avalikust, tasuta
[University Domains and Names API-st](https://github.com/Hipo/university-domains-list), mis ei vaja võtit.
Soovitused koostatakse valitud erialade kaupa ning nende hulgas on Eesti ja välismaa ülikoole.
Sobivus on saidi käsitsi koostatud soovitus, mitte API paremusjärjestus ega kinnitus konkreetse
õppekava kohta. Kontrolli alati õppekeelt, vastuvõtutingimusi ja õppekava ülikooli enda veebilehelt.

## Testid

```sh
npm test
```