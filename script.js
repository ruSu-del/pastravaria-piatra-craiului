(function () {
  "use strict";

  var copy = {
    ro: {
      title: "Păstrăvăria Piatra Craiului — Oportunitate de preluare",
      description: "Oportunitate de preluare integrală a Păstrăvăriei Piatra Craiului din Sătic–Rucăr. Afacere piscicolă, infrastructură și produse prezentate transparent.",
      "nav.business": "Afacerea",
      "nav.infrastructure": "Infrastructură",
      "nav.products": "Produse",
      "nav.handover": "Predare",
      "nav.contact": "Contact",
      "nav.cta": "Solicită detalii",
      "hero.eyebrow": "Oportunitate de preluare integrală",
      "hero.title": "Păstrăvăria<br><em>Piatra Craiului</em>",
      "hero.lead": "O afacere piscicolă cu tradiție în Sătic–Rucăr, într-un cadru montan aparte. Oportunitate de preluare integrală, prezentată cu informații clare și deschidere către dialog.",
      "hero.primary": "Discută despre preluare",
      "hero.location": "Sătic · Rucăr · județul Argeș",
      "hero.caption": "O afacere cu locul ei, în inima muntelui",
      "hero.imageAlt": "Vedere aeriană de iarnă a bazinelor Păstrăvăriei Piatra Craiului",
      "farm.label": "Zona păstrăvăriei",
      "facts.started": "începutul activității, conform materialelor",
      "facts.land": "teren menționat în documente",
      "facts.eggs": "capacitate de incubație per generație, conform documentelor",
      "facts.note": "Date preluate din materialele furnizate; detaliile actuale se confirmă în discuție.",
      "intro.kicker": "Despre afacere",
      "intro.title": "Crescută în ritmul<br><em>apei de munte.</em>",
      "intro.body": "Păstrăvăria Piatra Craiului se află în Săticul de Sus, comuna Rucăr, într-o zonă montană conectată la valea Dâmboviței. Materialele disponibile descriu o activitate începută în 2012, cu bazine betonate și spații dedicate incubării și precreșterii puietului.",
      "intro.detail": "Oferta de preluare este o ocazie de a continua și dezvolta o afacere locală, cu o identitate și o poveste deja conturate.",
      "intro.link": "Descoperă infrastructura",
      "infra.kicker": "Infrastructură documentată",
      "infra.title": "Gândită pentru<br><em>o exploatare atentă.</em>",
      "infra.lead": "Documentele descriu o fermă piscicolă organizată în jurul bazinelor, al circuitului de apă și al spațiilor de incubare.",
      "infra.card1.title": "Bazine betonate",
      "infra.card1.body": "Bazine de dimensiuni generoase, cu adâncime menționată de peste 2 metri și posibilitate de golire individuală.",
      "infra.card2.title": "Flux separat",
      "infra.card2.body": "Documentele descriu alimentarea separată a bazinelor, pentru gestionare individuală.",
      "infra.card3.title": "Incubare și precreștere",
      "infra.card3.body": "Sală de incubație și precreștere, cu o capacitate documentată de 500.000 de icre la fiecare generație.",
      "infra.card4.title": "Acces și amplasare",
      "infra.card4.body": "Materialele menționează acces pentru vehicule de mare tonaj și o suprafață de teren de peste 12.000 m².",
      "infra.note": "Caracteristicile de mai sus sunt preluate din documentele furnizate și trebuie verificate înainte de tranzacție.",
      "products.kicker": "Produse și specialități",
      "products.title": "Gustul locului,<br><em>în mai multe forme.</em>",
      "products.lead": "Materialele prezintă păstrăv crescut la Sătic și specialități care valorifică tradiția locală.",
      "products.trout.title": "Păstrăv de Sătic",
      "products.trout.body": "Materialele menționează păstrăv curcubeu, fântânel și indigen, fiecare cu particularități proprii.",
      "products.trout.alt": "Păstrăvi într-un bazin",
      "products.smoked.title": "Păstrăv afumat",
      "products.smoked.body": "O specialitate descrisă în pliant: coaptă și afumată cu fum din lemn de fag și pomi fructiferi.",
      "products.smoked.alt": "Păstrăv afumat tradițional",
      "products.roe.title": "Icre de păstrăv",
      "products.roe.body": "O delicatesă prezentată în materialele afacerii, cu textură crocantă și gust distinct.",
      "products.roe.alt": "Icre de păstrăv servite pe pâine",
      "products.note": "Disponibilitatea curentă a produselor se confirmă direct cu proprietarul.",
      "handover.kicker": "Preluare și predare",
      "handover.title": "O discuție clară,<br><em>de la primul pas.</em>",
      "handover.body": "Este promovată vânzarea integrală și predarea afacerii. Documentele disponibile descriu activitatea și o parte din infrastructură, dar nu conțin inventarul contractual al bunurilor, drepturilor sau obligațiilor incluse.",
      "handover.button": "Solicită lista exactă a predării",
      "handover.panelLabel": "De clarificat direct",
      "handover.item1": "Lista exactă a activelor și echipamentelor incluse",
      "handover.item2": "Stocuri, brand, canale online și documente aferente",
      "handover.item3": "Autorizații, contracte și condițiile transferului",
      "handover.item4": "Prețul, calendarul și forma predării",
      "handover.footnote": "Nicio componentă nu este prezentată ca inclusă fără confirmarea proprietarului.",
      "gallery.kicker": "Locul și activitatea",
      "gallery.title": "Sătic, la poalele<br><em>masivului Piatra Craiului.</em>",
      "gallery.caption1": "Bazinele păstrăvăriei în peisajul montan",
      "gallery.caption2": "Valea Dâmboviței · Sătic–Rucăr",
      "gallery.alt1": "Bazinul păstrăvăriei, cu munții împăduriți în fundal",
      "gallery.alt2": "Vale montană din zona Piatra Craiului",
      "faq.kicker": "Întrebări frecvente",
      "faq.title": "Informații<br><em>fără ocolișuri.</em>",
      "faq.q1": "Ce se predă exact la vânzare?",
      "faq.a1": "Materialele nu includ inventarul contractual al tranzacției. Solicitați direct lista completă a bunurilor, drepturilor și obligațiilor incluse înainte de a lua o decizie.",
      "faq.q2": "Ce produse sunt prezentate?",
      "faq.a2": "Păstrăv curcubeu, fântânel și indigen, păstrăv afumat și icre de păstrăv sunt menționate în materialele furnizate. Disponibilitatea actuală se confirmă direct.",
      "faq.q3": "Unde se află păstrăvăria?",
      "faq.a3": "În Săticul de Sus, comuna Rucăr, județul Argeș. Materialele descriu accesul din DN 73, prin DC 21, în direcția Sătic.",
      "faq.q4": "Cum aflu prețul și condițiile?",
      "faq.a4": "Prețul și condițiile de vânzare nu apar în documentele furnizate. Contactați proprietarul pentru detalii și pentru a discuta pașii următori.",
      "contact.kicker": "Contact",
      "contact.title": "Următorul pas<br><em>începe cu o discuție.</em>",
      "contact.body": "Cere informații despre afacere, infrastructură și lista exactă a elementelor care se predau.",
      "contact.phoneLabel": "Telefon",
      "contact.emailLabel": "E-mail",
      "form.title": "Trimite o solicitare",
      "form.name": "Numele tău",
      "form.email": "Adresa de e-mail",
      "form.phone": "Telefon (opțional)",
      "form.message": "Mesaj",
      "form.submit": "Pregătește e-mailul",
      "form.note": "Formularul deschide aplicația ta de e-mail și nu stochează mesajul pe acest site.",
      "form.status": "Se pregătește mesajul în aplicația ta de e-mail.",
      "footer.note": "Oportunitate de preluare integrală · Informații din materialele furnizate",
      "footer.top": "Înapoi sus",
      "footer.location": "Sătic · Rucăr · Argeș",
      "menu.open": "Deschide meniul",
      "menu.close": "Închide meniul",
      "brand.aria": "Păstrăvăria Piatra Craiului — început",
      "nav.label": "Navigare principală",
      "language.switch": "Switch to English"
    },
    en: {
      title: "Piatra Craiului Trout Farm — Acquisition Opportunity",
      description: "An opportunity to acquire Păstrăvăria Piatra Craiului in Sătic–Rucăr. The trout farm, its documented infrastructure and products are presented transparently.",
      "nav.business": "The business",
      "nav.infrastructure": "Infrastructure",
      "nav.products": "Products",
      "nav.handover": "Handover",
      "nav.contact": "Contact",
      "nav.cta": "Request details",
      "hero.eyebrow": "Full business acquisition opportunity",
      "hero.title": "Păstrăvăria<br><em>Piatra Craiului</em>",
      "hero.lead": "A trout-farming business with a history in Sătic–Rucăr, set in a distinctive mountain landscape. An opportunity to acquire the whole business, presented with clear information and an open invitation to talk.",
      "hero.primary": "Discuss the acquisition",
      "hero.location": "Sătic · Rucăr · Argeș County",
      "hero.caption": "A business rooted in its mountain setting",
      "hero.imageAlt": "Aerial winter view of the Păstrăvăria Piatra Craiului ponds",
      "farm.label": "Trout farm area",
      "facts.started": "business established, according to supplied materials",
      "facts.land": "land area stated in the documents",
      "facts.eggs": "hatchery capacity per generation, according to the documents",
      "facts.note": "Figures are taken from the supplied materials; current details should be confirmed directly.",
      "intro.kicker": "About the business",
      "intro.title": "Built around the<br><em>flow of mountain water.</em>",
      "intro.body": "Păstrăvăria Piatra Craiului is located in Săticul de Sus, in the Rucăr commune, in a mountain area connected to the Dâmbovița valley. The available materials describe a business started in 2012, with concrete ponds and dedicated spaces for incubation and early-stage fish rearing.",
      "intro.detail": "The acquisition offers a chance to continue and develop a local business with an established identity and story.",
      "intro.link": "Explore the infrastructure",
      "infra.kicker": "Documented infrastructure",
      "infra.title": "Designed for<br><em>careful operation.</em>",
      "infra.lead": "The documents describe a fish farm organized around its ponds, water system and incubation facilities.",
      "infra.card1.title": "Concrete ponds",
      "infra.card1.body": "Generously sized ponds, documented as more than 2 metres deep, with the option to drain them individually.",
      "infra.card2.title": "Separate water flow",
      "infra.card2.body": "The documents describe a separate water supply to each pond for individual management.",
      "infra.card3.title": "Incubation and early rearing",
      "infra.card3.body": "An incubation and early-rearing room, with a documented capacity of 500,000 eggs per generation.",
      "infra.card4.title": "Access and setting",
      "infra.card4.body": "The materials mention access for heavy vehicles and a land area of more than 12,000 m².",
      "infra.note": "These details come from the supplied documents and should be verified before a transaction.",
      "products.kicker": "Products and specialities",
      "products.title": "A taste of the place,<br><em>in several forms.</em>",
      "products.lead": "The materials describe trout raised in Sătic and specialities connected to local tradition.",
      "products.trout.title": "Sătic trout",
      "products.trout.body": "The materials mention rainbow, brook and native trout, each with its own characteristics.",
      "products.trout.alt": "Trout in a farm pond",
      "products.smoked.title": "Smoked trout",
      "products.smoked.body": "A speciality described in the brochure: baked and smoked over beech and fruitwood.",
      "products.smoked.alt": "Traditionally smoked trout",
      "products.roe.title": "Trout roe",
      "products.roe.body": "A delicacy featured in the business materials, with a crisp texture and distinctive taste.",
      "products.roe.alt": "Trout roe served on bread",
      "products.note": "Current product availability should be confirmed directly with the owner.",
      "handover.kicker": "Acquisition and handover",
      "handover.title": "A clear conversation,<br><em>from the first step.</em>",
      "handover.body": "The opportunity is presented as a full business sale and handover. The available documents describe the activity and some of its infrastructure, but do not include a contractual inventory of the assets, rights or liabilities being transferred.",
      "handover.button": "Request the exact handover list",
      "handover.panelLabel": "To be confirmed directly",
      "handover.item1": "Exact list of assets and equipment included",
      "handover.item2": "Inventory, brand, online channels and related materials",
      "handover.item3": "Permits, contracts and transfer conditions",
      "handover.item4": "Price, timing and handover format",
      "handover.footnote": "No component is described as included without the owner's confirmation.",
      "gallery.kicker": "The place and the work",
      "gallery.title": "Sătic, in the foothills<br><em>of the Piatra Craiului range.</em>",
      "gallery.caption1": "The farm ponds in their mountain setting",
      "gallery.caption2": "Dâmbovița Valley · Sătic–Rucăr",
      "gallery.alt1": "Fish farm pond with forested mountains in the background",
      "gallery.alt2": "Mountain valley in the Piatra Craiului area",
      "faq.kicker": "Frequently asked questions",
      "faq.title": "Clear answers,<br><em>straight away.</em>",
      "faq.q1": "What exactly is included in the sale?",
      "faq.a1": "The supplied materials do not include the contractual transaction inventory. Ask directly for a complete list of the assets, rights and liabilities included before making a decision.",
      "faq.q2": "Which products are featured?",
      "faq.a2": "Rainbow, brook and native trout, smoked trout and trout roe are mentioned in the supplied materials. Current availability should be confirmed directly.",
      "faq.q3": "Where is the trout farm?",
      "faq.a3": "In Săticul de Sus, Rucăr commune, Argeș County. The materials describe access from DN 73 via DC 21 towards Sătic.",
      "faq.q4": "How can I find out the price and terms?",
      "faq.a4": "The supplied documents do not state a sale price or terms. Contact the owner for details and to discuss next steps.",
      "contact.kicker": "Contact",
      "contact.title": "The next step<br><em>starts with a conversation.</em>",
      "contact.body": "Ask about the business, its infrastructure and the exact list of items included in the handover.",
      "contact.phoneLabel": "Phone",
      "contact.emailLabel": "Email",
      "form.title": "Send an enquiry",
      "form.name": "Your name",
      "form.email": "Email address",
      "form.phone": "Phone (optional)",
      "form.message": "Message",
      "form.submit": "Prepare email",
      "form.note": "This form opens your email app and does not store your message on this site.",
      "form.status": "Your email app is opening with the enquiry prepared.",
      "footer.note": "Full business acquisition opportunity · Information from supplied materials",
      "footer.top": "Back to top",
      "footer.location": "Sătic · Rucăr · Argeș",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "brand.aria": "Piatra Craiului Trout Farm — home",
      "nav.label": "Main navigation",
      "language.switch": "Treci la română"
    }
  };

  var currentLanguage = "ro";
  var languageButton = document.querySelector(".language-switch");
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".primary-nav");
  var contactForm = document.querySelector("#contact-form");
  var formStatus = document.querySelector("#form-status");

  function applyLanguage(language) {
    currentLanguage = language;
    var dictionary = copy[language];
    document.documentElement.lang = language;
    document.title = dictionary.title;
    document.querySelector('meta[name="description"]').setAttribute("content", dictionary.description);

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var value = dictionary[element.getAttribute("data-i18n")];
      if (value) element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      var value = dictionary[element.getAttribute("data-i18n-alt")];
      if (value) element.setAttribute("alt", value);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
      var value = dictionary[element.getAttribute("data-i18n-aria")];
      if (value) element.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-placeholder-ro]").forEach(function (element) {
      element.setAttribute("placeholder", element.getAttribute(language === "ro" ? "data-placeholder-ro" : "data-placeholder-en"));
    });

    languageButton.textContent = language === "ro" ? "EN" : "RO";
    languageButton.setAttribute("aria-label", dictionary["language.switch"]);
    menuButton.setAttribute("aria-label", dictionary[menuButton.getAttribute("aria-expanded") === "true" ? "menu.close" : "menu.open"]);
    try { localStorage.setItem("site-language", language); } catch (error) {}
  }

  languageButton.addEventListener("click", function () {
    applyLanguage(currentLanguage === "ro" ? "en" : "ro");
  });

  menuButton.addEventListener("click", function () {
    var isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
    menuButton.setAttribute("aria-label", copy[currentLanguage][!isOpen ? "menu.close" : "menu.open"]);
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", copy[currentLanguage]["menu.open"]);
      navigation.classList.remove("is-open");
    });
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var values = new FormData(contactForm);
    var labels = copy[currentLanguage];
    var subject = currentLanguage === "ro" ? "Solicitare — Păstrăvăria Piatra Craiului" : "Enquiry — Piatra Craiului Trout Farm";
    var message = [
      labels["form.name"] + ": " + values.get("name"),
      labels["form.email"] + ": " + values.get("email"),
      labels["form.phone"] + ": " + (values.get("phone") || "-"),
      labels["form.message"] + ":",
      values.get("message")
    ].join("\n");
    formStatus.textContent = labels["form.status"];
    window.location.href = "mailto:andrei.rizzea@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  });

  document.querySelector("#year").textContent = String(new Date().getFullYear());
  var savedLanguage = "ro";
  try { savedLanguage = localStorage.getItem("site-language") || "ro"; } catch (error) {}
  applyLanguage(savedLanguage === "en" ? "en" : "ro");
}());
