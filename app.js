const studies = [
  {
    id: "informatics",
    title: "Informaatika",
    school: "Tartu Ülikool",
    category: "tehnoloogia",
    description:
      "Informaatikas saad aru, kuidas arvutid ja tarkvara probleeme lahendavad. Õpid programmeerimise põhimõtteid, algoritme ja seda, kuidas ehitada toimivaid digitaalseid lahendusi.",
    why: "Sobib, kui sulle meeldib nuputada, süsteeme mõista ja ideid päriselt tööle panna. Sa ei pea juba enne õppima asumist proff olema — tähtis on huvi ja valmisolek katsetada.",
    future: "Võimalikud suunad on tarkvaraarendus, andmeteadus, küberturvalisus, tehisintellekt ja IT-analüüs.",
  },
  {
    id: "robotics",
    title: "Robootika ja mehhatroonika",
    school: "TalTech",
    category: "tehnoloogia",
    description:
      "See ühendab mehaanika, elektroonika ja programmeerimise. Õpid, kuidas masinad tajuvad ümbritsevat, liiguvad ja teevad koostööd — alates sensoritest kuni nutikate seadmeteni.",
    why: "Hea valik, kui tahad aru saada, kuidas asjad töötavad, ja sulle meeldib ühendada käeline tegutsemine tehnilise mõtlemisega.",
    future: "Edasi võib liikuda automaatika, robootika, tootearenduse, tööstustehnika või tehnoloogiaettevõtete suunas.",
  },
  {
    id: "psychology",
    title: "Psühholoogia",
    school: "Tartu Ülikool",
    category: "inimesed",
    description:
      "Psühholoogia uurib, kuidas inimesed mõtlevad, tunnevad ja käituvad. Õpid teaduspõhiseid meetodeid, inimese arengu ja vaimse toimimise kohta ning seda, kuidas uurimistööd teha.",
    why: "Võib sobida, kui oled uudishimulik inimeste ja nende käitumise suhtes ning tahad kuulata, analüüsida ja küsimusi esitada. Eriala ei piirdu ainult teraapiaga.",
    future: "Võimalikud jätkusuunad on teadus, haridus, personalitöö, kasutajakogemuse uurimine ja täiendõppega nõustamine.",
  },
  {
    id: "design",
    title: "Disain ja innovatsioon",
    school: "Eesti Kunstiakadeemia",
    category: "loovus",
    description:
      "Disainis uurid inimeste vajadusi ja lood neile toimivaid lahendusi. Töö võib tähendada teenuse, toote, ruumi või digitaalse kasutajakogemuse kavandamist.",
    why: "Vali see suund, kui tahad loovust kasutada päris probleemide lahendamiseks. Hea disain ei ole ainult ilus — see on arusaadav, läbimõeldud ja inimestele kasulik.",
    future: "Edasi saad liikuda graafilise, teenuse-, toote- või digidisaini, loovettevõtluse ja kasutajakogemuse valdkonda.",
  },
  {
    id: "medicine",
    title: "Arstiteadus",
    school: "Tartu Ülikool",
    category: "inimesed",
    description:
      "Arstiteaduses õpid inimkeha toimimist, haiguste ennetamist, diagnoosimist ja ravi. Õpingud on pikad ning ühendavad loodusteadused, kliinilise praktika ja inimestega töötamise.",
    why: "See võib olla sinu tee, kui sind huvitavad bioloogia ja meditsiin ning soovid teha vastutusrikast tööd inimeste tervise heaks. Arvesta, et õpingud nõuavad järjepidevust ja pühendumist.",
    future: "Pärast õpinguid jätkub tee erialase väljaõppega ning võimalusi on nii haiglates, tervishoius kui ka teaduses.",
  },
  {
    id: "law",
    title: "Õigusteadus",
    school: "Tartu Ülikool",
    category: "ühiskond",
    description:
      "Õigusteaduses õpid tundma õigussüsteemi, seaduste tõlgendamist ja õiguslike küsimuste lahendamist. Õpingutes on oluline täpne lugemine, argumenteerimine ja kirjalik eneseväljendus.",
    why: "See suund võib sobida, kui sind huvitavad ühiskonna toimimine, õiglus ja keeruliste probleemide analüüsimine.",
    future: "Võimalikud töösuunad on juristina avalikus või erasektoris, õigusnõustamine ja teadustöö. Ametialadel nagu advokaat kehtivad eraldi kvalifikatsiooninõuded.",
  },
  {
    id: "education",
    title: "Õpetajakoolitus",
    school: "Tallinna Ülikool",
    category: "inimesed",
    description:
      "Õpetajakoolituses õpid, kuidas inimesed õpivad, kuidas teadmisi edasi anda ning kuidas luua toetav ja kaasav õpikeskkond.",
    why: "See võib sobida, kui sulle meeldib teistega töötada, selgitada keerulisi teemasid ja toetada inimeste arengut.",
    future: "Võimalikud suunad on õpetajatöö, haridusprojektid, õppenõustamine ja haridusvaldkonna arendamine. Õpetaja ametikohal võivad kehtida täiendavad kvalifikatsiooninõuded.",
  },
  {
    id: "environment",
    title: "Keskkonnateadused",
    school: "Eesti Maaülikool",
    category: "loodus",
    description:
      "Keskkonnateadustes uurid looduskeskkonda, ökosüsteeme ja seda, kuidas inimtegevus neid mõjutab. Õppes kohtuvad loodusteadused, andmete kogumine ja kestlikud lahendused.",
    why: "See suund võib sobida, kui sind huvitavad loodus, kliima ja praktilised viisid keskkonnaprobleemide lahendamiseks.",
    future: "Võimalikud töösuunad on keskkonnakaitse, looduskaitse, keskkonnamõjude hindamine ja kestliku arengu projektid.",
  },
  {
    id: "communication",
    title: "Ajakirjandus ja kommunikatsioon",
    school: "Tartu Ülikool",
    category: "ühiskond",
    description:
      "Ajakirjanduse ja kommunikatsiooni õppes arendad oskust infot kontrollida, lugusid jutustada ning eri sihtrühmadega selgelt suhelda.",
    why: "See võib sobida, kui sind huvitavad ühiskonnas toimuv, kirjutamine, meedia ja inimeste ühendamine olulise infoga.",
    future: "Võimalikud töösuunad on ajakirjandus, kommunikatsioon, sisuloome, suhtekorraldus ja meediaanalüüs.",
  },
  {
    id: "data-science",
    title: "Andmeteadus",
    school: "Tartu Ülikool",
    category: "tehnoloogia",
    description:
      "Andmeteaduses õpid koguma, korrastama ja analüüsima suuri andmekogumeid, et leida neist mustreid ja teha põhjendatud järeldusi. Õppes kasutatakse statistikat, programmeerimist ja andmete visualiseerimist ning tutvutakse masinõppe põhimõtetega. Tulemuste selgitamine arusaadavalt on sama tähtis kui tehniline analüüs.",
    why: "See suund võib sobida, kui sulle meeldivad matemaatika, arvutid ja päris küsimustele vastuste otsimine. Eelnev programmeerimiskogemus tuleb kasuks, kuid õpingutes saab oskusi sammhaaval arendada.",
    future: "Võimalikud töösuunad on andmeanalüüs, andmeteadus, ärianalüütika, masinõpe ja teadustöö.",
  },
  {
    id: "architecture",
    title: "Arhitektuur",
    school: "Eesti Kunstiakadeemia",
    category: "loovus",
    description:
      "Arhitektuuris kavandad hooneid ja ruume, arvestades nii inimeste vajadusi, keskkonda kui ka tehnilisi piiranguid. Õpid ideid visanditest ja makettidest ruumiliste lahendusteni arendama ning tutvud ehituse, materjalide ja arhitektuuriajalooga. Õpingutes on tähtsal kohal projektid ja oma lahenduste esitlemine.",
    why: "See võib sobida, kui märkad ümbritsevat ruumi, naudid loovat probleemilahendust ning tahad ühendada kunsti ja tehnilise mõtlemise.",
    future: "Võimalikud suunad on arhitektuuri- ja ruumiplaneerimine, sisearhitektuur, linnaruumi arendamine ning ehitusprojektide koostöö.",
  },
  {
    id: "veterinary",
    title: "Loomaarstiteadus",
    school: "Eesti Maaülikool",
    category: "inimesed",
    description:
      "Loomaarstiteaduses õpid loomade organismi toimimist, haiguste ennetamist, diagnoosimist ja ravi. Õpingud ühendavad bioloogia ja meditsiini ning sisaldavad praktilist tööd loomadega. Eriala eeldab pikka ja järjepidevat õppimist ning valmisolekut võtta vastutus nii loomade heaolu kui ka nende omanike nõustamise eest.",
    why: "See suund võib sobida, kui sind huvitavad loomad ja loodusteadused ning oled valmis õppima nii teooriat kui ka praktilisi ravivõtteid.",
    future: "Võimalikud töökohad on loomakliinikutes, loomakasvatuses, toiduohutuses, veterinaarjärelevalves ja teaduses. Ametialal kehtivad erialased kvalifikatsiooninõuded.",
  },
  {
    id: "social-work",
    title: "Sotsiaaltöö",
    school: "Tallinna Ülikool",
    category: "inimesed",
    description:
      "Sotsiaaltöös õpid toetama inimesi ja peresid keerulistes olukordades ning mõistma, kuidas nende heaolu mõjutavad suhted, teenused ja ühiskondlikud olud. Õpingud käsitlevad nõustamist, sotsiaalpoliitikat, inimarengut ja eri tugisüsteeme. Oluline osa on praktilisel suhtlemisel ja eetiliste otsuste tegemisel.",
    why: "See võib sobida, kui soovid töötada inimestega, kuulata nende vajadusi ja aidata leida lahendusi, säilitades samal ajal professionaalsed piirid.",
    future: "Võimalikud töökohad on sotsiaalteenustes, kohalikes omavalitsustes, koolides, tervishoius ja vabaühendustes.",
  },
  {
    id: "tourism",
    title: "Turism ja hotellimajandus",
    school: "Tartu Ülikooli Pärnu kolledž",
    category: "ühiskond",
    description:
      "Turismi ja hotellimajanduse õppes saad teada, kuidas kujundatakse külastajatele häid reisielamusi ning juhitakse majutus- ja turismiteenuseid. Õpid tundma kliendikogemust, teenuste arendamist, turundust ja valdkonna majandust. Rahvusvaheline suhtlus, meeskonnatöö ja võõrkeeled on selles valdkonnas sageli igapäevased.",
    why: "See suund võib sobida, kui sind huvitavad reisimine, teenindus ja eri kultuuridest inimestega suhtlemine ning naudid mitmekesist tööpäeva.",
    future: "Võimalikud töösuunad on hotellide ja reisiettevõtete töö, turundus, sündmuste korraldamine ning sihtkohtade arendamine.",
  },
  {
    id: "business",
    title: "Majandus ja ettevõtlus",
    school: "TalTech",
    category: "ühiskond",
    description:
      "Majanduse ja ettevõtluse õppes saad aru, kuidas ettevõtted, turud ja ühiskond toimivad. Käsitled juhtimist, rahandust, ettevõtlust ja otsuste tegemist päris olukordades.",
    why: "Sobib, kui sind huvitab, miks mõned ideed kasvavad ettevõteteks ning kuidas ressursse ja inimesi targalt juhtida. Kasuks tuleb huvi nii numbrite kui ka inimeste vastu.",
    future: "Võimalikud suunad on ettevõtlus, turundus, finants, projektijuhtimine, analüütika või oma ettevõtte loomine.",
  },
];

const universityTargetsByChoice = {
  informatics: [
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Uuri arvutiteaduse, tarkvaraarenduse ja informaatika õppekavasid."],
    ["Estonia", "Tallinn University of Technology", "TalTech", "TalTechis on tehnoloogia, IT ja arvutisüsteemidega seotud õppesuunad."],
    ["Finland", "Aalto University", "Aalto Ülikool", "Aalto tehnoloogia- ja arvutiteaduse õpe võib sinu huviga sobida."],
    ["Netherlands", "Delft University of Technology", "Delfti Tehnikaülikool", "Delftis saad uurida arvutiteaduse ja tehnoloogia õppevõimalusi."],
  ],
  robotics: [
    ["Estonia", "Tallinn University of Technology", "TalTech", "Uuri TalTechi robootika, mehhatroonika ja automaatikaga seotud õppekavasid."],
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis leidub tehnoloogia- ja arvutiteaduse suundi, mis toetavad robootikaõpinguid."],
    ["Finland", "Aalto University", "Aalto Ülikool", "Aalto tehnoloogia- ja inseneeriaõpe võib robootikahuviga sobida."],
    ["Netherlands", "University of Twente", "Twente Ülikool", "Twente tehnoloogia- ja inseneeriaõpe pakub robootikaga seotud võimalusi."],
  ],
  psychology: [
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Uuri psühholoogia ja käitumisteadustega seotud õppekavasid."],
    ["Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis saad uurida psühholoogia ja sotsiaalteaduste võimalusi."],
    ["Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikool pakub psühholoogia ja käitumisteaduste õppevõimalusi."],
    ["Netherlands", "Universiteit Leiden", "Leideni Ülikool", "Leidenis saad uurida psühholoogia ja ühiskonnateaduste õppekavasid."],
  ],
  design: [
    ["Estonia", "Estonian Academy of Arts", "Eesti Kunstiakadeemia", "EKA kunsti-, disaini- ja ruumiloome õppesuunad haakuvad sinu valikuga."],
    ["Finland", "Aalto University", "Aalto Ülikool", "Aalto disaini- ja kunstivaldkonna õpe võib sinu loovate huvidega sobida."],
    ["United Kingdom", "University of the Arts London", "Londoni Kunstiülikool", "Uuri Londoni Kunstiülikooli kunsti- ja disainiõppe võimalusi."],
  ],
  medicine: [
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saab õppida arstiteadust ja terviseteadusi."],
    ["Sweden", "Uppsala University", "Uppsala Ülikool", "Uppsala Ülikoolis on meditsiini ja terviseteadustega seotud õppe- ja teadussuunad."],
    ["Denmark", "University of Copenhagen", "Kopenhaageni Ülikool", "Uuri Kopenhaageni Ülikooli meditsiini- ja terviseteaduste võimalusi."],
  ],
  law: [
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis on õigusteaduse õppekavad."],
    ["Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikooli õigusteaduse õpe võib sinu valikuga sobida."],
    ["Netherlands", "Universiteit Leiden", "Leideni Ülikool", "Leidenis saad uurida õigusteaduse ja rahvusvahelise õiguse õppesuundi."],
  ],
  education: [
    ["Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis on õpetajakoolituse ja haridusteaduste õppesuunad."],
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikool pakub õpetajakoolituse ja haridusteaduste võimalusi."],
    ["Finland", "University of Jyväskylä", "Jyväskylä Ülikool", "Jyväskylä Ülikoolis saad uurida õpetajakoolituse ja hariduse õppekavasid."],
  ],
  environment: [
    ["Estonia", "Estonian University of Life Sciences", "Eesti Maaülikool", "Eesti Maaülikoolis on keskkonna- ja loodusteadustega seotud õppesuunad."],
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Uuri Tartu Ülikooli keskkonna- ja loodusteaduste õppekavasid."],
    ["Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikoolis leidub keskkonna- ja loodusteaduste õppesuundi."],
    ["Netherlands", "Wageningen University", "Wageningeni Ülikool", "Wageningen keskendub muu hulgas keskkonna, looduse ja kestliku arenguga seotud õppele."],
  ],
  communication: [
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saad uurida ajakirjanduse ja kommunikatsiooni õppekavasid."],
    ["Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis on meedia ja kommunikatsiooniga seotud õppesuunad."],
    ["Netherlands", "University of Amsterdam", "Amsterdami Ülikool", "Amsterdami Ülikool pakub meedia- ja kommunikatsiooniteaduste õppesuundi."],
    ["United Kingdom", "University of the Arts London", "Londoni Kunstiülikool", "Uuri meedia, kommunikatsiooni ja loovtööga seotud õppevõimalusi."],
  ],
  "data-science": [
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saad uurida andmeteaduse ja arvutiteaduse õppekavasid."],
    ["Estonia", "Tallinn University of Technology", "TalTech", "TalTechis leidub andmeanalüüsi ja IT-ga seotud õppesuunad."],
    ["Finland", "Aalto University", "Aalto Ülikool", "Aalto tehnoloogia- ja andmeteaduse õpe võib sinu valikuga sobida."],
    ["Netherlands", "Delft University of Technology", "Delfti Tehnikaülikool", "Delftis saad uurida andmeteaduse ja arvutiteaduse õppesuundi."],
  ],
  architecture: [
    ["Estonia", "Estonian Academy of Arts", "Eesti Kunstiakadeemia", "EKA-s saab õppida arhitektuuri ja ruumiloomega seotud erialasid."],
    ["Finland", "Aalto University", "Aalto Ülikool", "Aalto arhitektuuri- ja disainiõpe võib sinu huvidega sobida."],
    ["Netherlands", "Delft University of Technology", "Delfti Tehnikaülikool", "Delftis saad uurida arhitektuuri ja ehitatud keskkonnaga seotud õppekavasid."],
  ],
  veterinary: [
    ["Estonia", "Estonian University of Life Sciences", "Eesti Maaülikool", "Eesti Maaülikoolis saab õppida loomaarstiteadust."],
    ["Finland", "University of Helsinki", "Helsingi Ülikool", "Helsingi Ülikoolis on veterinaarmeditsiini õppe- ja teadussuunad."],
    ["Denmark", "University of Copenhagen", "Kopenhaageni Ülikool", "Uuri Kopenhaageni Ülikooli veterinaaria ja loomateaduste võimalusi."],
  ],
  "social-work": [
    ["Estonia", "Tallinn University", "Tallinna Ülikool", "Tallinna Ülikoolis saad uurida sotsiaaltöö ja sotsiaalteaduste õppekavasid."],
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis on sotsiaalteaduste ja ühiskonna uurimise õppesuunad."],
    ["Finland", "University of Jyväskylä", "Jyväskylä Ülikool", "Jyväskylä Ülikoolis saad uurida sotsiaalteaduste ja sotsiaaltööga seotud õpinguid."],
  ],
  tourism: [
    ["Estonia", "University of Tartu", "Tartu Ülikooli Pärnu kolledž", "Pärnu kolledžis on turismi- ja teenusemajandusega seotud õppevõimalused."],
    ["Netherlands", "NHTV Breda University of Professional Education", "Breda Rakenduskõrgkool", "Breda kõrgkool keskendub muu hulgas turismi- ja vabaajamajanduse õppele."],
    ["United Kingdom", "University of Surrey", "Surrey Ülikool", "Uuri Surrey Ülikooli turismi- ja hotellimajanduse õppevõimalusi."],
  ],
  business: [
    ["Estonia", "Tallinn University of Technology", "TalTech", "TalTechis on majanduse, ettevõtluse ja juhtimisega seotud õppesuunad."],
    ["Estonia", "University of Tartu", "Tartu Ülikool", "Tartu Ülikoolis saad uurida majanduse ja ettevõtluse õppekavasid."],
    ["Finland", "Aalto University", "Aalto Ülikool", "Aalto majanduse ja ettevõtluse õppesuunad võivad sinu valikuga sobida."],
    ["Denmark", "Copenhagen Business School", "Kopenhaageni Ärikool", "Kopenhaageni Ärikool pakub äri- ja juhtimisvaldkonna õppevõimalusi."],
  ],
};

const cardsContainer = document.querySelector("#study-cards");
const filterButtons = document.querySelectorAll(".filter-chip");
const studyDialog = document.querySelector("#study-dialog");
const studyDialogContent = studyDialog.querySelector(".dialog-content");
const studyDialogClose = studyDialog.querySelector(".dialog-close");
const vocationalDialog = document.querySelector("#vocational-dialog");
const vocationalDialogClose = document.querySelector("#vocational-dialog-close");
const vocationalSummary = document.querySelector("#path-vocational > summary");
const environmentVideoPopup = document.querySelector("#environment-video-popup");
const environmentVideoClose = document.querySelector("#environment-video-close");
const environmentVideoFrame = document.querySelector("#environment-video-frame");
const authDialog = document.querySelector("#auth-dialog");
const authForm = document.querySelector("#auth-form");
const authEmail = document.querySelector("#auth-email");
const authPassword = document.querySelector("#auth-password");
const authError = document.querySelector("#auth-error");
const authToggle = document.querySelector("#auth-toggle");
const loginOpen = document.querySelector("#login-open");
const logoutButton = document.querySelector("#logout-button");
const savedSection = document.querySelector("#saved-section");
const savedList = document.querySelector("#saved-list");
const universitySearch = document.querySelector("#university-search");
const universityMessage = document.querySelector("#university-message");
const universityResults = document.querySelector("#university-results");
const universityNote = document.querySelector("#university-note");

const supabaseUrl = window.APP_CONFIG?.supabaseUrl?.trim();
const supabaseAnonKey = window.APP_CONFIG?.supabaseAnonKey?.trim();
const supabaseClient =
  supabaseUrl && supabaseAnonKey && window.supabase?.createClient
    ? window.supabase.createClient(supabaseUrl, supabaseAnonKey)
    : null;

let currentUser = null;
let savedChoices = new Set();
let authMode = "register";
let pendingSaveId = null;
let vocationalTrigger = null;
let environmentVideoTrigger = null;
let environmentVideoAfterClose = null;

const knownStudyIds = new Set(studies.map((study) => study.id));
const HIPO_DATA_URL =
  "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";
let hipoDataPromise;

function requireSupabaseClient() {
  if (!window.supabase?.createClient) {
    throw new Error("Supabase'i ühendust ei saanud laadida. Kontrolli internetiühendust ja proovi uuesti.");
  }
  if (!supabaseClient) {
    throw new Error("Supabase pole seadistatud. Lisa projekti URL ja Publishable/anon key faili supabase-config.js.");
  }
  return supabaseClient;
}

function renderCards(filter = "all") {
  const visibleStudies = studies.filter((study) => filter === "all" || study.category === filter);
  cardsContainer.innerHTML = visibleStudies
    .map(
      (study) => `
        <article class="study-card">
          <button class="study-open" type="button" data-study="${study.id}" aria-label="Loe erialast ${study.title}">
            <h3>${study.title}</h3>
            <span class="card-school">${study.school}</span>
          </button>
          <button class="save-choice" type="button" data-save="${study.id}" aria-pressed="${savedChoices.has(study.id)}" aria-label="${savedChoices.has(study.id) ? "Eemalda salvestatud valik" : "Salvesta erialavalik"}">${savedChoices.has(study.id) ? "♥" : "♡"}</button>
        </article>
      `,
    )
    .join("");

  cardsContainer.querySelectorAll(".study-open").forEach((button) => {
    button.addEventListener("click", () => openStudy(button.dataset.study));
  });
  cardsContainer.querySelectorAll(".save-choice").forEach((button) => {
    button.addEventListener("click", () => {
      const studyId = button.dataset.save;
      if (studyId === "environment") {
        openEnvironmentVideo(button, () => toggleChoice(studyId));
        return;
      }
      toggleChoice(studyId);
    });
  });
}

function createTextElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function openStudy(studyId) {
  const study = studies.find((item) => item.id === studyId);
  if (!study) return;

  studyDialogContent.replaceChildren();
  studyDialogContent.append(
    createTextElement("h2", "dialog-title", study.title),
    createTextElement("p", "dialog-school", study.school),
    createTextElement("p", "dialog-description", study.description),
  );
  const details = document.createElement("div");
  details.className = "dialog-details";
  for (const [heading, text] of [
    ["Miks seda valida?", study.why],
    ["Kuhu see võib viia?", study.future],
  ]) {
    const section = document.createElement("section");
    section.append(createTextElement("h3", "", heading), createTextElement("p", "", text));
    details.append(section);
  }
  const saveButton = document.createElement("button");
  saveButton.className = "university-button dialog-save";
  saveButton.type = "button";
  saveButton.dataset.save = study.id;
  updateSaveButton(saveButton, study.id);
  studyDialogContent.append(details, saveButton);
  studyDialog.showModal();
  studyDialogClose.focus();
}

function updateSaveButton(button, studyId) {
  const isSaved = savedChoices.has(studyId);
  button.setAttribute("aria-pressed", String(isSaved));
  if (button.classList.contains("dialog-save")) {
    button.textContent = isSaved ? "Eemalda salvestatud valikutest" : "Salvesta minu valikutesse";
  } else {
    button.textContent = isSaved ? "♥" : "♡";
    button.setAttribute("aria-label", isSaved ? "Eemalda salvestatud valik" : "Salvesta erialavalik");
  }
}

function renderSavedChoices() {
  savedSection.hidden = !currentUser;
  loginOpen.hidden = Boolean(currentUser);
  logoutButton.hidden = !currentUser;
  universitySearch.disabled = !savedChoices.size;
  savedList.replaceChildren();

  if (!currentUser) return;
  if (!savedChoices.size) {
    savedList.append(createTextElement("p", "saved-empty", "Sul pole veel salvestatud valikuid. Vali eriala juures südameikoon."));
  } else {
    for (const studyId of savedChoices) {
      const study = studies.find((item) => item.id === studyId);
      if (!study) continue;
      const choice = document.createElement("div");
      choice.className = "saved-choice";
      const name = createTextElement("span", "", study.title);
      const remove = createTextElement("button", "", "×");
      remove.type = "button";
      remove.dataset.save = study.id;
      remove.setAttribute("aria-label", `Eemalda ${study.title} salvestatud valikutest`);
      choice.append(name, remove);
      savedList.append(choice);
    }
  }
}

function applyCurrentUser(user) {
  currentUser = user;
  savedChoices = new Set();
  renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
  renderSavedChoices();
}

async function loadSavedChoices() {
  if (!currentUser) return;
  const client = requireSupabaseClient();
  const { data, error } = await client
    .from("saved_choices")
    .select("choice_id")
    .eq("user_id", currentUser.id);
  if (error) throw error;
  savedChoices = new Set(
    data.map((row) => row.choice_id).filter((choice) => knownStudyIds.has(choice)),
  );
  renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
  renderSavedChoices();
}

function showUniversityMessage(message, isError = false) {
  universityMessage.textContent = message;
  universityMessage.hidden = !message;
  universityMessage.classList.toggle("is-error", isError);
}

async function saveChoices(previousChoices) {
  try {
    const client = requireSupabaseClient();
    const added = [...savedChoices].filter((choice) => !previousChoices.has(choice));
    const removed = [...previousChoices].filter((choice) => !savedChoices.has(choice));
    if (added.length) {
      const { error } = await client.from("saved_choices").insert(
        added.map((choice_id) => ({ user_id: currentUser.id, choice_id })),
      );
      if (error) throw error;
    }
    if (removed.length) {
      const { error } = await client
        .from("saved_choices")
        .delete()
        .eq("user_id", currentUser.id)
        .in("choice_id", removed);
      if (error) throw error;
    }
    renderSavedChoices();
    return true;
  } catch (error) {
    showUniversityMessage(error.message, true);
    return false;
  }
}

async function toggleChoice(studyId) {
  if (!currentUser) {
    pendingSaveId = studyId;
    showAuthDialog("register");
    return;
  }
  if (!studies.some((study) => study.id === studyId)) return;

  const previous = new Set(savedChoices);
  if (savedChoices.has(studyId)) savedChoices.delete(studyId);
  else savedChoices.add(studyId);
  renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
  renderSavedChoices();
  if (!(await saveChoices(previous))) {
    savedChoices = previous;
    renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
    renderSavedChoices();
    return;
  }
  showUniversityMessage("");
  const dialogSave = studyDialogContent.querySelector(".dialog-save");
  if (dialogSave?.dataset.save === studyId) updateSaveButton(dialogSave, studyId);
}

function showAuthDialog(mode) {
  authMode = mode;
  const isRegister = authMode === "register";
  document.querySelector("#auth-title").textContent = isRegister ? "Loo konto" : "Logi sisse";
  document.querySelector("#auth-intro").textContent = isRegister
    ? "Salvesta erialavalikud ja leia sobivaid ülikoole."
    : "Vaata ja halda salvestatud erialavalikuid.";
  document.querySelector("#auth-submit").textContent = isRegister ? "Loo konto" : "Logi sisse";
  authToggle.textContent = isRegister ? "Sul on juba konto? Logi sisse" : "Uus siin? Loo konto";
  authPassword.autocomplete = isRegister ? "new-password" : "current-password";
  authError.hidden = true;
  authError.textContent = "";
  if (!authDialog.open) authDialog.showModal();
  authEmail.focus();
}

async function renderUniversityResults(universities) {
  universityResults.replaceChildren();
  for (const university of universities) {
    const card = document.createElement("article");
    card.className = "university-card";
    const location = [university.city, university.country].filter(Boolean).join(", ");
    card.append(
      createTextElement("h4", "", university.localName || university.name),
      createTextElement("p", "", `${university.name}${location ? ` · ${location}` : ""}`),
      createTextElement("p", "", university.why),
    );
    if (university.website) {
      try {
        const website = new URL(university.website);
        if (website.protocol === "https:") {
          const link = createTextElement("a", "", "Kooli veebileht");
          link.href = website.href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          card.append(link);
        }
      } catch {
        // Ignore invalid website URLs from the external API.
      }
    }
    universityResults.append(card);
  }
}

async function loadHipoUniversities() {
  if (!hipoDataPromise) {
    hipoDataPromise = fetch(HIPO_DATA_URL, { cache: "force-cache" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Ülikoolide andmeallikas vastas veaga (HTTP ${response.status}).`);
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Ülikoolide andmeallikas tagastas vigase vastuse.");
        }
        return data;
      })
      .catch((error) => {
        hipoDataPromise = undefined;
        throw error;
      });
  }
  return hipoDataPromise;
}

async function getUniversityRecommendations() {
  const institutions = await loadHipoUniversities();
  const institutionByName = new Map(
    institutions
      .filter(
        (institution) =>
          typeof institution?.name === "string" && typeof institution?.country === "string",
      )
      .map((institution) => [
        `${institution.country}|${institution.name.trim().replace(/\s+/g, " ").toLowerCase()}`,
        institution,
      ]),
  );
  const recommendations = new Map();

  for (const choiceId of savedChoices) {
    const study = studies.find((item) => item.id === choiceId);
    for (const [country, name, localName, reason] of universityTargetsByChoice[choiceId] || []) {
      const key = `${country}|${name.trim().replace(/\s+/g, " ").toLowerCase()}`;
      const recommendation = recommendations.get(key) || {
        country,
        name,
        localName,
        reasons: [],
        matchedChoices: [],
      };
      if (!recommendation.reasons.includes(reason)) recommendation.reasons.push(reason);
      if (study && !recommendation.matchedChoices.includes(study.title)) {
        recommendation.matchedChoices.push(study.title);
      }
      recommendations.set(key, recommendation);
    }
  }

  return [...recommendations.entries()]
    .map(([key, recommendation]) => {
      const institution = institutionByName.get(key);
      if (!institution) return null;
      const domain = Array.isArray(institution.domains)
        ? institution.domains.find(
            (value) =>
              typeof value === "string" &&
              /^[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?$/.test(value),
          )
        : null;
      return {
        name: institution.name,
        localName: recommendation.localName,
        city: "",
        country: recommendation.country,
        website: domain ? `https://${domain.toLowerCase()}` : "",
        why: recommendation.reasons.join(" "),
        matchedChoices: recommendation.matchedChoices,
      };
    })
    .filter(Boolean);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderCards(button.dataset.filter);
  });
});

document.querySelectorAll("[data-open-path]").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.getElementById(link.dataset.openPath);
    if (target instanceof HTMLDetailsElement) target.open = true;
    if (link.dataset.openPath === "path-vocational") {
      openVocationalDialog(link);
    }
  });
});

studyDialogContent.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) toggleChoice(saveButton.dataset.save);
});

studyDialogClose.addEventListener("click", () => studyDialog.close());
studyDialog.addEventListener("click", (event) => {
  if (event.target === studyDialog) studyDialog.close();
});

function openVocationalDialog(trigger) {
  vocationalTrigger = trigger;
  vocationalDialog.hidden = false;
  vocationalDialogClose.focus();
}

function closeVocationalDialog() {
  vocationalDialog.hidden = true;
  vocationalTrigger?.focus();
  vocationalTrigger = null;
}

function openEnvironmentVideo(trigger, afterClose) {
  const frame = document.createElement("iframe");
  frame.src = "https://www.tiktok.com/player/v1/7502571060303334678?autoplay=1&muted=1";
  frame.title = "TikToki video";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;

  environmentVideoTrigger = trigger;
  environmentVideoAfterClose = afterClose;
  environmentVideoFrame.replaceChildren(frame);
  environmentVideoPopup.hidden = false;
  environmentVideoClose.focus();
}

function closeEnvironmentVideo() {
  if (environmentVideoPopup.hidden) return;
  environmentVideoPopup.hidden = true;
  environmentVideoFrame.replaceChildren();
  const trigger = environmentVideoTrigger;
  const afterClose = environmentVideoAfterClose;
  environmentVideoTrigger = null;
  environmentVideoAfterClose = null;
  trigger?.focus();
  afterClose?.();
}

vocationalSummary.addEventListener("click", () => openVocationalDialog(vocationalSummary));
vocationalDialogClose.addEventListener("click", closeVocationalDialog);
vocationalDialog.addEventListener("click", (event) => {
  if (event.target === vocationalDialog) closeVocationalDialog();
});
environmentVideoClose.addEventListener("click", closeEnvironmentVideo);
environmentVideoPopup.addEventListener("click", (event) => {
  if (event.target === environmentVideoPopup) closeEnvironmentVideo();
});
document.addEventListener("keydown", (event) => {
  if (!environmentVideoPopup.hidden && event.key === "Escape") {
    event.preventDefault();
    closeEnvironmentVideo();
    return;
  }
  if (!environmentVideoPopup.hidden && event.key === "Tab") {
    const frame = environmentVideoFrame.querySelector("iframe");
    if (event.shiftKey && document.activeElement === environmentVideoClose) {
      event.preventDefault();
      frame.focus();
    } else if (!event.shiftKey && document.activeElement === frame) {
      event.preventDefault();
      environmentVideoClose.focus();
    }
    return;
  }
  if (vocationalDialog.hidden) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeVocationalDialog();
    return;
  }
  if (event.key !== "Tab") return;

  const link = vocationalDialog.querySelector("a");
  if (event.shiftKey && document.activeElement === vocationalDialogClose) {
    event.preventDefault();
    link.focus();
  } else if (!event.shiftKey && document.activeElement === link) {
    event.preventDefault();
    vocationalDialogClose.focus();
  }
});

document.querySelector("#auth-close").addEventListener("click", () => authDialog.close());
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) authDialog.close();
});
loginOpen.addEventListener("click", () => showAuthDialog("login"));
authToggle.addEventListener("click", () => showAuthDialog(authMode === "register" ? "login" : "register"));

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  authError.hidden = true;
  const submitButton = document.querySelector("#auth-submit");
  submitButton.disabled = true;
  try {
    const client = requireSupabaseClient();
    const email = authEmail.value.trim();
    const password = authPassword.value;
    let data;
    let error;
    if (authMode === "register") {
      ({ data, error } = await client.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
        },
      }));
      if (!error && !data.session) {
        authPassword.value = "";
        authError.textContent = "Konto loodi. Kinnita see oma e-postile saadetud lingi kaudu, seejärel logi sisse.";
        authError.hidden = false;
        return;
      }
    } else {
      ({ data, error } = await client.auth.signInWithPassword({ email, password }));
    }
    if (error) throw error;
    if (!data.user) throw new Error("Supabase ei tagastanud kasutajakontot. Proovi uuesti.");
    applyCurrentUser(data.user);
    await loadSavedChoices();
    authPassword.value = "";
    authDialog.close();
    if (pendingSaveId) {
      const idToSave = pendingSaveId;
      pendingSaveId = null;
      if (!savedChoices.has(idToSave)) await toggleChoice(idToSave);
    }
  } catch (error) {
    authError.textContent = error.message;
    authError.hidden = false;
  } finally {
    submitButton.disabled = false;
  }
});

logoutButton.addEventListener("click", async () => {
  logoutButton.disabled = true;
  try {
    const client = requireSupabaseClient();
    const { error } = await client.auth.signOut();
    if (error) throw error;
    applyCurrentUser(null);
    showUniversityMessage("");
    universityResults.replaceChildren();
    universityNote.hidden = true;
  } catch (error) {
    showUniversityMessage(error.message, true);
  } finally {
    logoutButton.disabled = false;
  }
});

universitySearch.addEventListener("click", async () => {
  universitySearch.disabled = true;
  universityResults.replaceChildren();
  universityNote.hidden = true;
  showUniversityMessage("Otsin sinu valikutele sobivaid Eesti ja välismaa ülikoole…");
  try {
    const universities = await getUniversityRecommendations();
    await renderUniversityResults(universities);
    universityNote.replaceChildren(createTextElement("span", "", "Andmeallikas: "));
    const source = createTextElement("a", "", "Hipo andmestik");
    source.href = "https://github.com/Hipo/university-domains-list";
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    universityNote.append(source);
    universityNote.hidden = false;
    showUniversityMessage(
      universities.length ? "" : "API ei leidnud nendele valikutele vastavaid ülikoole.",
    );
  } catch (error) {
    showUniversityMessage(error.message, true);
  } finally {
    universitySearch.disabled = !savedChoices.size;
  }
});

async function initialize() {
  renderCards();
  if (!supabaseClient) {
    renderSavedChoices();
    return;
  }
  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    applyCurrentUser(data.session?.user || null);
    if (currentUser) await loadSavedChoices();
  } catch (error) {
    showUniversityMessage(error.message, true);
  }
}

initialize();
