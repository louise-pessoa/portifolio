// Troca de idioma PT/EN do portfólio.
// O texto em português fica no próprio HTML; aqui ficam só as traduções em inglês.
// Usa apenas textContent (nunca innerHTML), então nenhum texto vira código na página.
(function () {
  "use strict";

  var EN = {
    skip: "Skip to content",
    navLabel: "Sections",
    homeLabel: "Home",
    navProjects: "Projects",
    navExp: "Experience",
    navContact: "Contact",
    lead: "Computer Science student at CESAR School. I work with automation and AI, agile management and full-stack development.",
    belief: "I believe that, with the right people and the right motivations, technology changes people's lives for the better.",
    mainLinks: "Main links",
    nowTitle: "What I'm doing now",
    now1t: "Internship at SEFAZ-PE:",
    now1: "Python automation and AI at the Tax Benefits Directorate of Pernambuco's Finance Department.",
    now2: "co-founder of a startup for intellectual property management.",
    now3: "I lead project management for a program that supports women in tech.",
    now4t: "Learning:",
    now4: "cybersecurity, Java with Spring Boot and Japanese.",
    projTitle: "Projects",
    projSub: "From newest to oldest.",
    p0m: "2026 · Theory of Computation",
    p0t: "Shortest paths: Dijkstra × Bellman-Ford",
    p0: "A reproducible benchmark comparing Dijkstra (with a heap) and Bellman-Ford, implemented in Python and C11 on the same graphs, measuring time and peak memory. I presented the results to the professor.",
    tagGraphs: "Graphs",
    p1m: "2026 · Summer Job CESAR + Recife City Hall",
    p1: "Prototype of an urban intelligence platform for Recife Island that brings together data from city agencies, with a focus on climate management. Built after interviews with COP and EMPREL and a Lean Inception.",
    p2m: "2026 · Algorithms and Data Structures",
    p2: "A game about Recife's cuisine, built around sorting algorithms and data structures. I was the back-end developer, game designer and AI sprite artist.",
    tagGenAI: "Generative AI",
    p3: "A calculator that compares the sustainability of physical and digital card transactions, with scenario simulation and PDF reports. I was Scrum Master, Project Manager and back-end developer.",
    p4m: "2026 · Research",
    p4: "An MMU simulator that compares the FIFO and LRU page replacement policies on ARM64 (macOS) and x86-64 (WSL2).",
    tagOS: "Operating Systems",
    p5: "Refactoring of the mobile web version of the JCPE newspaper to improve user retention and engagement. I was Project Manager, Scrum Master and back-end developer.",
    p6m: "2025 · Team of 7",
    p6: "A platform for reviewing movies and series, with social and recommendation features. I was a full-stack developer and QA.",
    p7m: "2025 · Accessibility",
    p7: "An accessible blind man's buff game for people with hearing impairments: vibration gets stronger as the player gets closer, instead of sound. I was Project Manager and back-end developer.",
    seeGh: "See on GitHub",
    expTitle: "Experience",
    e1w: "Dec 2026 · present",
    e1t: "QA and Data Freelancer",
    e1: "Usability, functionality and security testing of web platforms (HCI heuristics, OWASP, LGPD), with prioritized reports, plus bulk data loading.",
    e2w: "Sep 2026 · present",
    e2t: "Intern at the Tax Benefits Directorate (DBF), SEFAZ-PE",
    e2: "Python automation that captures decrees published in Pernambuco's Official Gazette (CEPE), checks them against the directorate's database and generates standardized PDFs; extraction of public notices into PostgreSQL with a local LLM.",
    seePipe: "See the pipeline",
    e3w: "Sep 2026 · present",
    e3t: "Co-founder, Scrum Master and BI at MIP",
    e3: "Intellectual property management startup being built in CESAR's Órbita Program (Class Zero 2026.2). I run the sprints in Linear integrated with GitHub, on a team of 7.",
    e4w: "Jul 2026 · present",
    e4t: "Project Management Lead at SWITAB",
    e4: "Supporting Women In Technology Across Borders: project management and mentoring.",
    e5t: "Google Student Ambassadors Program",
    e5: "I took part in the program's first cycle in Brazil.",
    e6w: "Jul 2026",
    e6t: "Summer Job Fellow, CESAR + Recife City Hall",
    e6: "Built EstuarIA, a prototype agentic layer that brings together data from city agencies for Recife Island.",
    e7w: "Aug 2025 · Jun 2026",
    e7t: "Teaching Assistant at CESAR School",
    e7: "Digital Systems (Arduino, ESP32), Projects 1 (ideation, pitching, agile management) and Imperative and Functional Programming (C).",
    skTitle: "Skills",
    sk1: "Languages",
    tagHtml: "HTML and CSS",
    sk2: "Back-end and data",
    tagLLM: "Local LLMs",
    sk3: "Management and quality",
    tagHci: "HCI",
    tagQa: "QA and testing",
    sk4: "Spoken languages",
    lang1: "Portuguese (native)",
    lang2: "English (advanced)",
    lang3: "Japanese (basic)",
    eduTitle: "Education",
    eduDeg: "Bachelor's in Computer Science",
    eduTxt: ", CESAR School. 4th semester completed, expected graduation in December 2028.",
    courses: "Courses: Introduction to Cybersecurity (Cisco, in progress), Brazil Quantum Camp (CESAR and Eldorado), Data with Python Immersion (Alura), JavaScript Essentials 1 and Computer Hardware Basics (Cisco), Django Templates and Best Practices (Alura).",
    ctTitle: "Let's talk?",
    ct: "I'm open to creative, innovative and impactful projects. The fastest way to reach me is on LinkedIn or by email.",
    ctLabel: "Contact",
    footer: "made by Louise Pessoa in Recife · 2026"
  };

  var META = {
    pt: {
      title: document.title,
      desc: (document.querySelector('meta[name="description"]') || {}).content || ""
    },
    en: {
      title: "Louise Pessoa | Computer Science",
      desc: "Portfolio of Louise Pessoa, Computer Science student at CESAR School (Recife): automation and AI at SEFAZ-PE, co-founder of MIP, agile management and full-stack development."
    }
  };

  var KEY = "portfolio-lang";
  var PT = {};
  var PT_ARIA = {};

  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* navegador sem armazenamento: tudo bem */ }
  }

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function apply(lang) {
    var en = lang === "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var text = en ? EN[k] : PT[k];
      if (typeof text === "string") el.textContent = text;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      var text = en ? EN[k] : PT_ARIA[k];
      if (typeof text === "string") el.setAttribute("aria-label", text);
    });

    document.documentElement.lang = en ? "en" : "pt-BR";
    document.title = en ? META.en.title : META.pt.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", en ? META.en.desc : META.pt.desc);

    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = en ? "PT" : "EN";
      btn.setAttribute("lang", en ? "pt-BR" : "en");
      btn.setAttribute("aria-label", en ? "Ler em português" : "Read in English");
    }
  }

  function start() {
    // Guarda o texto original em português antes de trocar qualquer coisa
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in PT)) PT[k] = el.textContent;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (!(k in PT_ARIA)) PT_ARIA[k] = el.getAttribute("aria-label");
    });

    document.documentElement.classList.add("js");

    // Primeira visita: segue o idioma do navegador (português ou inglês)
    var lang = saved();
    if (lang !== "pt" && lang !== "en") {
      var nav = (navigator.language || "pt").toLowerCase();
      lang = nav.indexOf("pt") === 0 ? "pt" : "en";
    }
    var current = lang;
    apply(current);

    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        current = current === "en" ? "pt" : "en";
        apply(current);
        save(current);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
