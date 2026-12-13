const studies = [
  {
    id: "informatics",
    title: "Informaatika",
    school: "Tartu Ülikool",
    category: "tehnoloogia",
    symbol: "</>",
    description:
      "Informaatikas saad aru, kuidas arvutid ja tarkvara probleeme lahendavad. Õpid programmeerimise põhimõtteid, algoritme ja seda, kuidas ehitada toimivaid digitaalseid lahendusi.",
    why: "Sobib, kui sulle meeldib nuputada, süsteeme mõista ja ideid päriselt tööle panna. Sa ei pea juba enne õppima asumist proff olema — tähtis on huvi ja valmisolek katsetada.",
    future: "Võimalikud suunad on tarkvaraarendus, andmeteadus, küberturvalisus, tehisintellekt ja IT-analüüs.",
    tags: ["tehnoloogia", "loovus", "programmeerimine"],
  },
  {
    id: "robotics",
    title: "Robootika ja mehhatroonika",
    school: "TalTech",
    category: "tehnoloogia",
    symbol: "⌘",
    description:
      "See ühendab mehaanika, elektroonika ja programmeerimise. Õpid, kuidas masinad tajuvad ümbritsevat, liiguvad ja teevad koostööd — alates sensoritest kuni nutikate seadmeteni.",
    why: "Hea valik, kui tahad aru saada, kuidas asjad töötavad, ja sulle meeldib ühendada käeline tegutsemine tehnilise mõtlemisega.",
    future: "Edasi võib liikuda automaatika, robootika, tootearenduse, tööstustehnika või tehnoloogiaettevõtete suunas.",
    tags: ["tehnoloogia", "inseneeria"],
  },
  {
    id: "psychology",
    title: "Psühholoogia",
    school: "Tartu Ülikool",
    category: "inimesed",
    symbol: "◉",
    description:
      "Psühholoogia uurib, kuidas inimesed mõtlevad, tunnevad ja käituvad. Õpid teaduspõhiseid meetodeid, inimese arengu ja vaimse toimimise kohta ning seda, kuidas uurimistööd teha.",
    why: "Võib sobida, kui oled uudishimulik inimeste ja nende käitumise suhtes ning tahad kuulata, analüüsida ja küsimusi esitada. Eriala ei piirdu ainult teraapiaga.",
    future: "Võimalikud jätkusuunad on teadus, haridus, personalitöö, kasutajakogemuse uurimine ja täiendõppega nõustamine.",
    tags: ["inimesed", "ühiskond", "psühholoogia"],
  },
  {
    id: "design",
    title: "Disain ja innovatsioon",
    school: "Eesti Kunstiakadeemia",
    category: "loovus",
    symbol: "✳",
    description:
      "Disainis uurid inimeste vajadusi ja lood neile toimivaid lahendusi. Töö võib tähendada teenuse, toote, ruumi või digitaalse kasutajakogemuse kavandamist.",
    why: "Vali see suund, kui tahad loovust kasutada päris probleemide lahendamiseks. Hea disain ei ole ainult ilus — see on arusaadav, läbimõeldud ja inimestele kasulik.",
    future: "Edasi saad liikuda graafilise, teenuse-, toote- või digidisaini, loovettevõtluse ja kasutajakogemuse valdkonda.",
    tags: ["loovus", "inimesed", "disain"],
  },
  {
    id: "medicine",
    title: "Arstiteadus",
    school: "Tartu Ülikool",
    category: "inimesed",
    symbol: "+",
    description:
      "Arstiteaduses õpid inimkeha toimimist, haiguste ennetamist, diagnoosimist ja ravi. Õpingud on pikad ning ühendavad loodusteadused, kliinilise praktika ja inimestega töötamise.",
    why: "See võib olla sinu tee, kui sind huvitavad bioloogia ja meditsiin ning soovid teha vastutusrikast tööd inimeste tervise heaks. Arvesta, et õpingud nõuavad järjepidevust ja pühendumist.",
    future: "Pärast õpinguid jätkub tee erialase väljaõppega ning võimalusi on nii haiglates, tervishoius kui ka teaduses.",
    tags: ["inimesed", "ühiskond", "tervishoid"],
  },
  {
    id: "law",
    title: "Õigusteadus",
    school: "Tartu Ülikool",
    category: "ühiskond",
    symbol: "§",
    description:
      "Õigusteaduses õpid tundma õigussüsteemi, seaduste tõlgendamist ja õiguslike küsimuste lahendamist. Õpingutes on oluline täpne lugemine, argumenteerimine ja kirjalik eneseväljendus.",
    why: "See suund võib sobida, kui sind huvitavad ühiskonna toimimine, õiglus ja keeruliste probleemide analüüsimine.",
    future: "Võimalikud töösuunad on juristina avalikus või erasektoris, õigusnõustamine ja teadustöö. Ametialadel nagu advokaat kehtivad eraldi kvalifikatsiooninõuded.",
    tags: ["ühiskond", "õigus"],
  },
  {
    id: "education",
    title: "Õpetajakoolitus",
    school: "Tallinna Ülikool",
    category: "inimesed",
    symbol: "✎",
    description:
      "Õpetajakoolituses õpid, kuidas inimesed õpivad, kuidas teadmisi edasi anda ning kuidas luua toetav ja kaasav õpikeskkond.",
    why: "See võib sobida, kui sulle meeldib teistega töötada, selgitada keerulisi teemasid ja toetada inimeste arengut.",
    future: "Võimalikud suunad on õpetajatöö, haridusprojektid, õppenõustamine ja haridusvaldkonna arendamine. Õpetaja ametikohal võivad kehtida täiendavad kvalifikatsiooninõuded.",
    tags: ["inimesed", "haridus"],
  },
  {
    id: "environment",
    title: "Keskkonnateadused",
    school: "Eesti Maaülikool",
    category: "loodus",
    symbol: "⌁",
    description:
      "Keskkonnateadustes uurid looduskeskkonda, ökosüsteeme ja seda, kuidas inimtegevus neid mõjutab. Õppes kohtuvad loodusteadused, andmete kogumine ja kestlikud lahendused.",
    why: "See suund võib sobida, kui sind huvitavad loodus, kliima ja praktilised viisid keskkonnaprobleemide lahendamiseks.",
    future: "Võimalikud töösuunad on keskkonnakaitse, looduskaitse, keskkonnamõjude hindamine ja kestliku arengu projektid.",
    tags: ["keskkond"],
  },
  {
    id: "communication",
    title: "Ajakirjandus ja kommunikatsioon",
    school: "Tartu Ülikool",
    category: "ühiskond",
    symbol: "✳",
    description:
      "Ajakirjanduse ja kommunikatsiooni õppes arendad oskust infot kontrollida, lugusid jutustada ning eri sihtrühmadega selgelt suhelda.",
    why: "See võib sobida, kui sind huvitavad ühiskonnas toimuv, kirjutamine, meedia ja inimeste ühendamine olulise infoga.",
    future: "Võimalikud töösuunad on ajakirjandus, kommunikatsioon, sisuloome, suhtekorraldus ja meediaanalüüs.",
    tags: ["ühiskond", "kommunikatsioon"],
  },
  {
    id: "data-science",
    title: "Andmeteadus",
    school: "Tartu Ülikool",
    category: "tehnoloogia",
    symbol: "∑",
    description:
      "Andmeteaduses õpid koguma, korrastama ja analüüsima suuri andmekogumeid, et leida neist mustreid ja teha põhjendatud järeldusi. Õppes kasutatakse statistikat, programmeerimist ja andmete visualiseerimist ning tutvutakse masinõppe põhimõtetega. Tulemuste selgitamine arusaadavalt on sama tähtis kui tehniline analüüs.",
    why: "See suund võib sobida, kui sulle meeldivad matemaatika, arvutid ja päris küsimustele vastuste otsimine. Eelnev programmeerimiskogemus tuleb kasuks, kuid õpingutes saab oskusi sammhaaval arendada.",
    future: "Võimalikud töösuunad on andmeanalüüs, andmeteadus, ärianalüütika, masinõpe ja teadustöö.",
    tags: ["tehnoloogia", "programmeerimine", "andmeteadus"],
  },
  {
    id: "architecture",
    title: "Arhitektuur",
    school: "Eesti Kunstiakadeemia",
    category: "loovus",
    symbol: "⌂",
    description:
      "Arhitektuuris kavandad hooneid ja ruume, arvestades nii inimeste vajadusi, keskkonda kui ka tehnilisi piiranguid. Õpid ideid visanditest ja makettidest ruumiliste lahendusteni arendama ning tutvud ehituse, materjalide ja arhitektuuriajalooga. Õpingutes on tähtsal kohal projektid ja oma lahenduste esitlemine.",
    why: "See võib sobida, kui märkad ümbritsevat ruumi, naudid loovat probleemilahendust ning tahad ühendada kunsti ja tehnilise mõtlemise.",
    future: "Võimalikud suunad on arhitektuuri- ja ruumiplaneerimine, sisearhitektuur, linnaruumi arendamine ning ehitusprojektide koostöö.",
    tags: ["loovus", "disain", "arhitektuur"],
  },
  {
    id: "veterinary",
    title: "Loomaarstiteadus",
    school: "Eesti Maaülikool",
    category: "inimesed",
    symbol: "✚",
    description:
      "Loomaarstiteaduses õpid loomade organismi toimimist, haiguste ennetamist, diagnoosimist ja ravi. Õpingud ühendavad bioloogia ja meditsiini ning sisaldavad praktilist tööd loomadega. Eriala eeldab pikka ja järjepidevat õppimist ning valmisolekut võtta vastutus nii loomade heaolu kui ka nende omanike nõustamise eest.",
    why: "See suund võib sobida, kui sind huvitavad loomad ja loodusteadused ning oled valmis õppima nii teooriat kui ka praktilisi ravivõtteid.",
    future: "Võimalikud töökohad on loomakliinikutes, loomakasvatuses, toiduohutuses, veterinaarjärelevalves ja teaduses. Ametialal kehtivad erialased kvalifikatsiooninõuded.",
    tags: ["inimesed", "tervishoid", "veterinaaria"],
  },
  {
    id: "social-work",
    title: "Sotsiaaltöö",
    school: "Tallinna Ülikool",
    category: "inimesed",
    symbol: "◎",
    description:
      "Sotsiaaltöös õpid toetama inimesi ja peresid keerulistes olukordades ning mõistma, kuidas nende heaolu mõjutavad suhted, teenused ja ühiskondlikud olud. Õpingud käsitlevad nõustamist, sotsiaalpoliitikat, inimarengut ja eri tugisüsteeme. Oluline osa on praktilisel suhtlemisel ja eetiliste otsuste tegemisel.",
    why: "See võib sobida, kui soovid töötada inimestega, kuulata nende vajadusi ja aidata leida lahendusi, säilitades samal ajal professionaalsed piirid.",
    future: "Võimalikud töökohad on sotsiaalteenustes, kohalikes omavalitsustes, koolides, tervishoius ja vabaühendustes.",
    tags: ["inimesed", "ühiskond", "sotsiaaltöö"],
  },
  {
    id: "tourism",
    title: "Turism ja hotellimajandus",
    school: "Tartu Ülikooli Pärnu kolledž",
    category: "ühiskond",
    symbol: "⌖",
    description:
      "Turismi ja hotellimajanduse õppes saad teada, kuidas kujundatakse külastajatele häid reisielamusi ning juhitakse majutus- ja turismiteenuseid. Õpid tundma kliendikogemust, teenuste arendamist, turundust ja valdkonna majandust. Rahvusvaheline suhtlus, meeskonnatöö ja võõrkeeled on selles valdkonnas sageli igapäevased.",
    why: "See suund võib sobida, kui sind huvitavad reisimine, teenindus ja eri kultuuridest inimestega suhtlemine ning naudid mitmekesist tööpäeva.",
    future: "Võimalikud töösuunad on hotellide ja reisiettevõtete töö, turundus, sündmuste korraldamine ning sihtkohtade arendamine.",
    tags: ["ühiskond", "ettevõtlus", "turism"],
  },
  {
    id: "business",
    title: "Majandus ja ettevõtlus",
    school: "TalTech",
    category: "ühiskond",
    symbol: "↗",
    description:
      "Majanduse ja ettevõtluse õppes saad aru, kuidas ettevõtted, turud ja ühiskond toimivad. Käsitled juhtimist, rahandust, ettevõtlust ja otsuste tegemist päris olukordades.",
    why: "Sobib, kui sind huvitab, miks mõned ideed kasvavad ettevõteteks ning kuidas ressursse ja inimesi targalt juhtida. Kasuks tuleb huvi nii numbrite kui ka inimeste vastu.",
    future: "Võimalikud suunad on ettevõtlus, turundus, finants, projektijuhtimine, analüütika või oma ettevõtte loomine.",
    tags: ["ühiskond", "loovus", "ettevõtlus"],
  },
];

const cardsContainer = document.querySelector("#study-cards");
const filterButtons = document.querySelectorAll(".filter-chip");
const studyDialog = document.querySelector("#study-dialog");
const studyDialogContent = studyDialog.querySelector(".dialog-content");
const studyDialogClose = studyDialog.querySelector(".dialog-close");
const authDialog = document.querySelector("#auth-dialog");
const authForm = document.querySelector("#auth-form");
const authEmail = document.querySelector("#auth-email");
const authPassword = document.querySelector("#auth-password");
const authError = document.querySelector("#auth-error");
const authToggle = document.querySelector("#auth-toggle");
const accountStatus = document.querySelector("#account-status");
const loginOpen = document.querySelector("#login-open");
const logoutButton = document.querySelector("#logout-button");
const savedSection = document.querySelector("#saved-section");
const savedList = document.querySelector("#saved-list");
const universitySearch = document.querySelector("#university-search");
const universityMessage = document.querySelector("#university-message");
const universityResults = document.querySelector("#university-results");
const universityNote = document.querySelector("#university-note");

const API_BASE_URL = (window.APP_CONFIG?.apiBaseUrl || "").replace(/\/+$/, "");
const SESSION_TOKEN_KEY = "mis-jargmiseks-session-token";

let currentUser = null;
let savedChoices = new Set();
let authMode = "register";
let pendingSaveId = null;

async function requestJson(path, options = {}) {
  const sessionToken = localStorage.getItem(SESSION_TOKEN_KEY);
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: "same-origin",
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "API-serveriga ei saa ühendust. Renderi backend pole käivitatud või API-aadress on vale.",
      );
    }
    throw error;
  }
  let data;
  try {
    data = await response.json();
  } catch {
    if (response.status === 404) {
      throw new Error(
        "API-server vastas 404-ga. Käivita Renderi Blueprint või kontrolli api-config.js API-aadressi.",
      );
    }
    throw new Error(`API-server tagastas arusaamatu vastuse (HTTP ${response.status}).`);
  }
  if (!response.ok) {
    throw new Error(data.error || "Päring ebaõnnestus. Proovi uuesti.");
  }
  return data;
}

function renderCards(filter = "all") {
  const visibleStudies = studies.filter((study) => filter === "all" || study.tags.includes(filter));
  cardsContainer.innerHTML = visibleStudies
    .map(
      (study) => `
        <article class="study-card">
          <button class="study-open" type="button" data-study="${study.id}" aria-label="Loe erialast ${study.title}">
            <span class="card-topline">
              <span class="card-index">SUUND / ${String(studies.indexOf(study) + 1).padStart(2, "0")}</span>
              <span class="card-category">${study.category}</span>
            </span>
            <span class="card-symbol" aria-hidden="true">${study.symbol}</span>
            <h3>${study.title}</h3>
            <span class="card-school">${study.school}</span>
            <span class="card-description">${study.description}</span>
            <span class="card-more">AVASTA SUUNDA ↗</span>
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
    button.addEventListener("click", () => toggleChoice(button.dataset.save));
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
    createTextElement("p", "dialog-kicker", `SUUND / ${study.category} / ${study.school}`),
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
  saveButton.className = "university-button dialog-save btn";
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
  accountStatus.textContent = currentUser ? currentUser.email : "Külastajana";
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

function showUniversityMessage(message, isError = false) {
  universityMessage.textContent = message;
  universityMessage.hidden = !message;
  universityMessage.classList.toggle("is-error", isError);
}

async function saveChoices() {
  try {
    await requestJson("/api/choices", {
      method: "PUT",
      body: JSON.stringify({ choices: [...savedChoices] }),
    });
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
  if (!(await saveChoices())) {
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
  document.querySelector("#auth-kicker").textContent = isRegister ? "SINU VALIKUD, SINU KONTOL" : "TERE TULEMAST TAGASI";
  document.querySelector("#auth-title").textContent = isRegister ? "Jäta oma valikud meelde." : "Jätka sealt, kus pooleli jäid.";
  document.querySelector("#auth-intro").textContent = isRegister
    ? "Loo konto, et saaksid oma erialavalikud siia salvestada."
    : "Logi sisse, et näha oma salvestatud erialavalikuid.";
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
    card.className = "university-card col";
    const location = [university.city, university.country].filter(Boolean).join(", ");
    card.append(
      createTextElement("h4", "", university.localName || university.name),
      createTextElement("p", "", `${university.name}${location ? ` · ${location}` : ""}`),
      createTextElement("p", "", university.why),
    );
    if (Array.isArray(university.matchedChoices) && university.matchedChoices.length) {
      card.append(
        createTextElement("p", "university-match", `Seotud eriala: ${university.matchedChoices.join(", ")}`),
      );
    }
    if (university.website) {
      try {
        const website = new URL(university.website);
        if (website.protocol === "https:") {
          const link = createTextElement("a", "", "KOOLI VEEBILEHT ↗");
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

document.querySelector("#auth-close").addEventListener("click", () => authDialog.close());
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) authDialog.close();
});
loginOpen.addEventListener("click", () => showAuthDialog("login"));
authToggle.addEventListener("click", () => showAuthDialog(authMode === "register" ? "login" : "register"));

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  authError.hidden = true;
  const endpoint = authMode === "register" ? "/api/register" : "/api/login";
  const submitButton = document.querySelector("#auth-submit");
  submitButton.disabled = true;
  try {
    const data = await requestJson(endpoint, {
      method: "POST",
      body: JSON.stringify({
        email: authEmail.value.trim(),
        password: authPassword.value,
      }),
    });
    if (typeof data.token !== "string" || !data.token) {
      throw new Error("Server ei tagastanud sisselogimise tokenit. Proovi hiljem uuesti.");
    }
    localStorage.setItem(SESSION_TOKEN_KEY, data.token);
    currentUser = data.user;
    authPassword.value = "";
    authDialog.close();
    await loadSavedChoices();
    if (pendingSaveId) {
      const idToSave = pendingSaveId;
      pendingSaveId = null;
      if (!savedChoices.has(idToSave)) {
        savedChoices.add(idToSave);
        renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
        renderSavedChoices();
        await saveChoices();
      }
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
    await requestJson("/api/logout", { method: "POST", body: "{}" });
    localStorage.removeItem(SESSION_TOKEN_KEY);
    currentUser = null;
    savedChoices = new Set();
    renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
    renderSavedChoices();
    showUniversityMessage("");
    universityResults.replaceChildren();
    universityNote.hidden = true;
  } catch (error) {
    showUniversityMessage(error.message, true);
  } finally {
    logoutButton.disabled = false;
  }
});

async function loadSavedChoices() {
  const data = await requestJson("/api/choices");
  savedChoices = new Set(data.choices);
  renderCards(document.querySelector(".filter-chip.is-active")?.dataset.filter || "all");
  renderSavedChoices();
}

universitySearch.addEventListener("click", async () => {
  universitySearch.disabled = true;
  universityResults.replaceChildren();
  universityNote.hidden = true;
  showUniversityMessage("Otsin sinu valikutele sobivaid Eesti ja välismaa ülikoole…");
  try {
    const data = await requestJson("/api/universities");
    await renderUniversityResults(data.universities);
    universityNote.replaceChildren(createTextElement("span", "", data.note));
    try {
      const source = new URL(data.sourceUrl);
      if (source.protocol === "https:" && source.hostname === "github.com") {
        const link = createTextElement("a", "", "Hipo andmestik");
        link.href = source.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        universityNote.append(document.createTextNode(" Allikas: "), link);
      }
    } catch {
      // Ignore an invalid source URL from the API response.
    }
    universityNote.hidden = false;
    showUniversityMessage(data.universities.length ? "" : "API ei leidnud nendele valikutele vastavaid ülikoole.");
  } catch (error) {
    showUniversityMessage(error.message, true);
  } finally {
    universitySearch.disabled = !savedChoices.size;
  }
});

async function initialize() {
  renderCards();
  try {
    const data = await requestJson("/api/me");
    currentUser = data.user;
    if (currentUser) await loadSavedChoices();
    else {
      localStorage.removeItem(SESSION_TOKEN_KEY);
      renderSavedChoices();
    }
  } catch (error) {
    showUniversityMessage(error.message, true);
  }
}

initialize();
