# Mis järgmiseks?

Eestikeelne teejuht pärast gümnaasiumi. GitHub Pages majutab staatilist veebilehte ning Supabase
tasuta projekt võimaldab kasutajatel kontot luua ja valikuid salvestada.

## Käivitamine

Vaja on Python 3 ja Node.js. Käivita server projekti kaustas:

```sh
npm install
npm start
```

Seejärel ava [http://localhost:8000](http://localhost:8000).

## Tasuta Supabase seadistamine

1. Loo [Supabase'is](https://supabase.com/dashboard) projekt ja vali **Free** plaan.
2. Ava projekti API seaded ning kopeeri **Project URL** ja **Publishable key** (või vana
   **anon/public** võti) faili `supabase-config.js`.
3. Ava Supabase'i SQL Editor, käivita fail `supabase-schema.sql` ning loo salvestatud valikute tabel
   koos kasutajapõhiste Row Level Security reeglitega.
4. Supabase'i **Authentication → URL Configuration** all määra Site URL-iks
   `https://luukasneeme.github.io/loputoo/` ning lisa Redirect URLs hulka
   `https://luukasneeme.github.io/loputoo/**` ja kohalikuks arenduseks `http://localhost:8000/**`.
5. Lükka `supabase-config.js` muudatus GitHubi. GitHub Pages avaldab uuenduse automaatselt.

Kasuta ainult Publishable/anon võtit — **ära kopeeri veebilehele `service_role` ega Secret key'd**.
Salvestatud valikute tabel kasutab RLS-i, et iga kasutaja saaks näha ja muuta ainult enda valikuid.
Supabase Free'il on kasutuspiirangud ja teenus võib tasuta projekti vähese kasutuse korral ajutiselt
peatada.
Kui e-posti kinnitus on sisse lülitatud, kinnita registreerumisel postkasti saadetud link enne
sisselogimist.

Ülikoolide nimed ja domeenid laaditakse Hipo avalikust andmestikust HTTPS-i kaudu. Soovitused
koostatakse valitud erialade kaupa; need ei kinnita konkreetse õppekava olemasolu. Kontrolli alati
õppekeelt, vastuvõtutingimusi ja õppekava ülikooli enda veebilehelt.

## Testid

```sh
npm test
```