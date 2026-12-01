// All site content, in English (default) and French.
export type Lang = "en" | "fr";
export type L = { en: string; fr: string };
export const EMAIL = "guillaume.trapet21@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/guillaume-trapet-831023207";
export const GITHUB = "https://github.com/Fulcrum1";
export const CV_URL = "/cv-guillaume-trapet.pdf"; // put the PDF in /public with this name

/* ---------------- UI strings ---------------- */
export const UI_TEXT = {
  en: {
    nav: { home: "Home", about: "About", projects: "Projects", contact: "Contact", portfolio: "Portfolio", hobbies: "Hobbies" },
    role: "Full-Stack Developer",
    lead: "I build <b>business web applications</b>: the tools companies use every day to plan their teams, track time, and manage customers and orders. From the database to the interface, and into production.",
    c1: "See my projects", c2: "Contact me",
    avail: "Available now · Open to roles in France, remote or abroad",
    aboutP1: "I'm a full-stack developer from France. For nearly four years at Infofil, I designed, built and maintained <b>business applications</b> for clients: scheduling and time tracking, a works council platform, a CRM with an online shop, and a website monitoring tool.",
    aboutP2: "I mostly work with <b>Laravel, Vue.js and MySQL</b>. I also <b>migrated a legacy application from Oracle to SQL Server</b>, stored procedures included. Right now I'm strengthening my <b>Java with Spring Boot</b>.",
    offnote: "Off the clock: motorbikes (ten days across Hokkaido last summer), video games, photography and cinema. <a href=\"/hobbies/\">More about it</a>.",
    facts: [
      ["Availability", "Immediately"],
      ["Looking for", "In France, remote or abroad"],
      ["Experience", "Nearly 4 years, Infofil"],
      ["Education", "DUT in computer science, Dijon"],
      ["Languages", "French (native), English (professional)"],
      ["Time zone", "CET (UTC+1)"],
      ["Work permit", "EU citizen, no visa needed in the EU"],
    ],
    full: "See my full path",
    hPro: "PROFESSIONAL PROJECTS", hPerso: "PERSONAL PROJECTS",
    notePro: "Built at Infofil for clients. The code and screens are confidential, so here is what each one does.",
    notePerso: "Work in progress, with the code on GitHub.",
    base: "Unless noted, built with", std: "Default stack, see above",
    more: "Details", less: "Fewer details", code: "View code",
    ctBig: "Interested in working together? Let's talk.",
    ctP: "Email is the fastest way to reach me. I reply to every message.",
    copy: "Copy", copied: "Copied", write: "Write", open: "Open", download: "Download", resume: "Resume", resumePdf: "Resume (PDF)",
    footer: "Full-Stack Developer",
    themeDark: "Dark theme", themeLight: "Light theme",
    // portfolio
    pfLead: "My full path: work experience, internships and education.",
    pfExp: "EXPERIENCE", pfEdu: "EDUCATION", pfData: "Databases", pfTools: "Tools",
    print: "Print or save as PDF",
    // hobbies
    offTitle: "Off the clock", offLead: "What I do when I'm not coding: riding, gaming, photography, travel and films.",
    tripH: "JAPAN, SUMMER 2026",
    tripP: "26 days across Japan in July 2026: ten days riding solo around Hokkaido on a Suzuki V-Strom 650, then Kyushu, Kyoto and Tokyo by plane, train and on foot.",
    days: "days", kmMoto: "km by motorbike", daysMoto: "days on the bike", regions: "regions",
    vJapan: "Whole trip", vHok: "Hokkaido by motorbike",
    legMoto: "By motorbike, Suzuki V-Strom 650", legOther: "By plane and train",
    seeLoop: "See the motorbike loop", loopH: "The Hokkaido loop",
    loopP: "Landing at Chitose, then Otaru and up the Sea of Japan coast to Rumoi, across the mountains to Sōunkyō, out east to the Shiretoko peninsula, down to the lakes of Kawayu and Akan, and back west through Furano to finish in Sapporo.",
    steps: "Stops along the way", pickStop: "Pick a stop to see its photos.", photosOf: "Photos", noPhotos: "No photos for this stop.",
    gmAll: "Open the loop in Google Maps", close: "Close", prevPhoto: "Previous photo", nextPhoto: "Next photo",
    hobH: "HOBBIES",
    // 404
    nfTitle: "PAGE NOT FOUND", nfText: "This page doesn't exist, or it moved when the site was rebuilt.", nfHome: "Back to home",
    // "under construction" pop-up
    wipTitle: "WORK IN PROGRESS", wipText: "This site is still being built. Some content may be missing or change, but feel free to look around!", wipOk: "Got it",
  },
  fr: {
    nav: { home: "Accueil", about: "À propos", projects: "Projets", contact: "Contact", portfolio: "Portfolio", hobbies: "Loisirs" },
    role: "Développeur Full-Stack",
    lead: "Je conçois des <b>applications web métier</b> : les outils que les entreprises utilisent chaque jour pour planifier leurs équipes, suivre les temps, gérer clients et commandes. De la base de données à l'interface, jusqu'à la mise en production.",
    c1: "Voir mes projets", c2: "Me contacter",
    avail: "Disponible immédiatement · Ouvert aux postes en France, en remote ou à l'étranger",
    aboutP1: "Je suis développeur full-stack, basé en France. Pendant près de quatre ans chez Infofil, j'ai conçu, développé et maintenu des <b>applications métier</b> pour des clients : planning et gestion des temps, plateforme CSE, CRM avec boutique en ligne et outil de monitoring de sites.",
    aboutP2: "Je travaille surtout avec <b>Laravel, Vue.js et MySQL</b>. J'ai aussi <b>migré une application legacy d'Oracle vers SQL Server</b>, procédures stockées comprises. En ce moment, je renforce mon <b>Java avec Spring Boot</b>.",
    offnote: "En dehors du code : moto (dix jours à travers Hokkaidō l'été dernier), jeux vidéo, photo et cinéma. <a href=\"/hobbies/\">En savoir plus</a>.",
    facts: [
      ["Disponibilité", "Immédiate"],
      ["Je cherche", "En France, en remote ou à l'étranger"],
      ["Expérience", "Près de 4 ans, Infofil"],
      ["Formation", "DUT Informatique, Dijon"],
      ["Langues", "Français (natif), anglais (professionnel)"],
      ["Fuseau horaire", "CET (UTC+1)"],
      ["Autorisation de travail", "Citoyen européen, sans visa dans l'UE"],
    ],
    full: "Voir mon parcours complet",
    hPro: "PROJETS PROFESSIONNELS", hPerso: "PROJETS PERSONNELS",
    notePro: "Réalisés chez Infofil pour des clients. Le code et les écrans sont confidentiels, voici donc ce que fait chacun.",
    notePerso: "Projets en cours, avec le code sur GitHub.",
    base: "Sauf mention contraire, réalisés avec", std: "Stack habituelle, voir plus haut",
    more: "Détails", less: "Moins de détails", code: "Voir le code",
    ctBig: "Envie de travailler ensemble ? Parlons-en.",
    ctP: "L'e-mail est le moyen le plus rapide de me joindre. Je réponds à chaque message.",
    copy: "Copier", copied: "Copié", write: "Écrire", open: "Ouvrir", download: "Télécharger", resume: "CV", resumePdf: "CV (PDF)",
    footer: "Développeur Full-Stack",
    themeDark: "Thème sombre", themeLight: "Thème clair",
    pfLead: "Mon parcours complet : expériences, stages et formation.",
    pfExp: "EXPÉRIENCES", pfEdu: "FORMATION", pfData: "Bases de données", pfTools: "Outils",
    print: "Imprimer ou enregistrer en PDF",
    offTitle: "Loisirs", offLead: "Ce que je fais quand je ne code pas : moto, jeux vidéo, photo, voyage et cinéma.",
    tripH: "JAPON, ÉTÉ 2026",
    tripP: "26 jours au Japon en juillet 2026 : dix jours en solo à moto autour d'Hokkaidō sur une Suzuki V-Strom 650, puis Kyūshū, Kyōto et Tōkyō en avion, en train et à pied.",
    days: "jours", kmMoto: "km à moto", daysMoto: "jours à moto", regions: "régions",
    vJapan: "Tout le voyage", vHok: "Hokkaidō à moto",
    legMoto: "À moto, Suzuki V-Strom 650", legOther: "En avion et en train",
    seeLoop: "Voir la boucle à moto", loopH: "La boucle d'Hokkaidō",
    loopP: "Arrivée à Chitose, puis Otaru et la côte de la mer du Japon jusqu'à Rumoi, les montagnes jusqu'à Sōunkyō, la péninsule de Shiretoko à l'est, les lacs de Kawayu et d'Akan, et le retour vers l'ouest par Furano pour finir à Sapporo.",
    steps: "Étapes", pickStop: "Choisissez une étape pour voir ses photos.", photosOf: "Photos", noPhotos: "Pas de photo pour cette étape.",
    gmAll: "Ouvrir la boucle dans Google Maps", close: "Fermer", prevPhoto: "Photo précédente", nextPhoto: "Photo suivante",
    hobH: "LOISIRS",
    nfTitle: "PAGE INTROUVABLE", nfText: "Cette page n'existe pas, ou elle a bougé lors de la refonte du site.", nfHome: "Retour à l'accueil",
    wipTitle: "EN CONSTRUCTION", wipText: "Ce site est en cours de création. Certains contenus peuvent manquer ou évoluer, mais la visite est ouverte !", wipOk: "Compris",
  },
} as const;
export type UIText = (typeof UI_TEXT)["en"];

/* ---------------- Projects ---------------- */
export type Project = { t: L; m: L; d: L; s: string[]; x?: L; more?: { en: string[]; fr: string[] }; url?: string };
export const BASE_STACK = ["Laravel", "Vue.js", "Inertia.js", "MySQL", "PHP"];
export const PRO: Project[] = [
  { t: { en: "Scheduling & time tracking", fr: "Planning et gestion des temps" }, m: { en: "HR", fr: "RH" },
    d: { en: "Staff <b>planning calendar</b>, <b>leave requests and balances</b>, clock-in processing and scheduled monthly jobs.", fr: "<b>Calendrier de planning</b>, <b>demandes et soldes de congés</b>, traitement des pointages et tâches mensuelles planifiées." },
    s: ["Svelte"], x: { en: "Svelte instead of Vue", fr: "Svelte au lieu de Vue" },
    more: {
      en: ["Planning calendar with one resource per team, plus a team management screen with comments", "Leave balance counters, including the rollover from one year to the next", "Scheduled Laravel commands for clock-ins and monthly recurring tasks", "Email alert when an employee clocks in late", "Reusable searchable and sortable tables, and an API scoped to the services a manager is allowed to see", "Tracked down a date bug that skewed leave balance deductions"],
      fr: ["Calendrier de planning avec une ressource par équipe, et un écran de gestion d'équipe avec commentaires", "Compteurs de soldes de congés, y compris le report d'une année sur l'autre", "Commandes Laravel planifiées pour les pointages et les tâches mensuelles récurrentes", "Alerte e-mail quand un salarié pointe en retard", "Tableaux réutilisables avec recherche et tri, et une API limitée aux services qu'un responsable a le droit de voir", "Correction d'un bug de dates qui faussait les déductions de congés"] } },
  { t: { en: "CSE Platform", fr: "Plateforme CSE" }, m: { en: "Works council", fr: "Comité social et économique" },
    d: { en: "Management app for a works council: <b>dashboard</b>, <b>stock</b> and <b>order management</b>.", fr: "Application de gestion pour un CSE : <b>tableau de bord</b>, <b>stocks</b> et <b>commandes</b>." }, s: [] },
  { t: { en: "CRM & E-commerce", fr: "CRM & E-commerce" }, m: { en: "Sales", fr: "Ventes" },
    d: { en: "Customer, order and statistics management with an <b>integrated online shop</b>.", fr: "Gestion des clients, des commandes et des statistiques, avec une <b>boutique en ligne intégrée</b>." }, s: [] },
  { t: { en: "Oracle to SQL Server migration", fr: "Migration Oracle vers SQL Server" }, m: { en: "Legacy", fr: "Legacy" },
    d: { en: "Moved a legacy ASP Classic application <b>from Oracle to SQL Server</b> without breaking it.", fr: "Passage d'une application ASP Classic <b>d'Oracle vers SQL Server</b>, sans la casser." },
    s: ["ASP Classic", "SQL Server", "Oracle"], x: { en: "Different stack", fr: "Autre stack" },
    more: {
      en: ["Ported the business stored procedures from Oracle to SQL Server", "Fixed the type mismatches the migration brought to light", "Solved a shared database connection that was getting corrupted", "Added a CSV import feature"],
      fr: ["Portage des procédures stockées métier d'Oracle vers SQL Server", "Correction des incompatibilités de types révélées par la migration", "Résolution d'une connexion base de données partagée qui se corrompait", "Ajout d'une fonctionnalité d'import CSV"] } },
  { t: { en: "Site Status Monitor", fr: "Monitoring de sites" }, m: { en: "Monitoring", fr: "Monitoring" },
    d: { en: "Checks that websites are up, with <b>detailed reports</b> in a modern interface.", fr: "Vérifie que les sites répondent, avec des <b>rapports détaillés</b> dans une interface moderne." },
    s: ["Go", "React", "Next.js", "TypeScript"], x: { en: "Different stack", fr: "Autre stack" } },
];
export const PERSO: Project[] = [
  { t: { en: "Motorbike Maintenance", fr: "Entretien moto" }, m: { en: "In progress", fr: "En cours" }, url: GITHUB,
    d: { en: "Service history for each bike and <b>reminders for upcoming maintenance</b>. I'm writing the <b>Spring Boot</b> back end myself to deepen my Java.", fr: "Historique d'entretien de chaque moto et <b>rappels des entretiens à venir</b>. J'écris moi-même le back-end <b>Spring Boot</b> pour approfondir Java." },
    s: ["Spring Boot", "PostgreSQL", "Angular"],
    more: {
      en: ["REST API secured with JWT authentication", "Database schema versioned with Flyway migrations", "A service that works out the status of each maintenance item: done, due soon or overdue", "Angular front end talking to the API"],
      fr: ["API REST sécurisée par authentification JWT", "Schéma de base de données versionné avec des migrations Flyway", "Un service qui calcule l'état de chaque entretien : fait, bientôt dû ou en retard", "Front-end Angular qui consomme l'API"] } },
  { t: { en: "Learning App", fr: "Application d'apprentissage" }, m: { en: "In progress", fr: "En cours" }, url: GITHUB,
    d: { en: "<b>Flashcards</b> and <b>progress tracking</b> to learn at your own pace.", fr: "<b>Flashcards</b> et <b>suivi de progression</b> pour apprendre à son rythme." }, s: ["Next.js", "NestJS", "TypeScript", "PostgreSQL"] },
  { t: { en: "Subscription Tracker", fr: "Suivi d'abonnements" }, m: { en: "In progress", fr: "En cours" }, url: GITHUB,
    d: { en: "All your <b>subscriptions and invoices</b> in one place.", fr: "Tous vos <b>abonnements et factures</b> au même endroit." }, s: ["Nuxt", "Go", "PostgreSQL"] },
];
export const TECH_ICON: Record<string, string> = {
  "Vue.js": "vue", Vue: "vue", Laravel: "laravel", PHP: "php", MySQL: "mysql", Svelte: "svelte", "Inertia.js": "inertia",
  React: "react", "Next.js": "next", Go: "go", TypeScript: "ts", NestJS: "nest", Nuxt: "nuxt", PostgreSQL: "postgres",
  "Spring Boot": "spring", Angular: "angular", JWT: "jwt", "Node.js": "node", Git: "git", GitHub: "githubb", Docker: "docker",
  "Tailwind CSS": "tailwind", "Laravel / PHP": "laravel",
};

/* ---------------- Portfolio page ---------------- */
export type Entry = { w: L; p: L; t: L; k: L; s: L; h?: L; l?: { en: string[]; fr: string[] } };
export const EXPERIENCE: Entry[] = [
  { w: { en: "Oct 2022 – Jul 2026", fr: "Oct. 2022 – juil. 2026" }, p: { en: "Infofil, Genlis", fr: "Infofil, Genlis" }, t: { en: "Full-stack developer", fr: "Développeur full-stack" }, k: { en: "Permanent contract", fr: "CDI" },
    s: { en: "Design and development of tailored business web applications, alone or within a team, to streamline and digitise internal processes for client companies.", fr: "Conception et développement d'applications web métier sur mesure, seul ou en équipe, pour simplifier et digitaliser les processus internes d'entreprises clientes." },
    h: { en: "Tasks", fr: "Missions" },
    l: { en: ["<b>Functional analysis</b>: gathering requirements, writing specifications, proposing technical solutions.", "<b>Advanced features</b>: management modules, dashboards, REST APIs, automation tools.", "<b>Software architecture</b>: performance optimisation, modular design, back-end and front-end best practices.", "<b>Production deployment</b>: server setup, deployment, monitoring, incident response.", "<b>Agile workflow</b>: short iterations, client meetings, continuous improvement."],
         fr: ["<b>Analyse fonctionnelle</b> : recueil des besoins, rédaction de spécifications, propositions techniques.", "<b>Fonctionnalités avancées</b> : modules de gestion, tableaux de bord, API REST, outils d'automatisation.", "<b>Architecture logicielle</b> : optimisation des performances, conception modulaire, bonnes pratiques back-end et front-end.", "<b>Mise en production</b> : configuration serveur, déploiement, supervision, gestion des incidents.", "<b>Méthode agile</b> : itérations courtes, échanges avec les clients, amélioration continue."] } },
  { w: { en: "Apr – Jun 2021", fr: "Avr. – juin 2021" }, p: { en: "Sidel Packing Solutions, Corcelles-lès-Cîteaux", fr: "Sidel Packing Solutions, Corcelles-lès-Cîteaux" }, t: { en: "Developer intern", fr: "Stagiaire développeur" }, k: { en: "Internship", fr: "Stage" },
    s: { en: "Immersion in an international industrial company to modernise a core software component. Main mission: migrating an outdated PHP library to a modern, fully compatible alternative.", fr: "Immersion dans un environnement industriel international pour moderniser un composant logiciel clé. Mission principale : migrer une librairie PHP obsolète vers une alternative moderne et entièrement compatible." },
    h: { en: "What I did", fr: "Ce que j'ai fait" },
    l: { en: ["Compared the options: documentation review, testing and benchmarking.", "Built an automated test environment to secure the migration.", "Wrote technical documentation and reported regularly to the engineering team.", "Presented the final solution and handed it over to the team."],
         fr: ["Analyse comparative des solutions : documentation, tests et benchmarks.", "Mise en place d'un environnement de tests automatisés pour sécuriser la migration.", "Rédaction de documentation technique et échanges réguliers avec l'équipe d'ingénierie.", "Présentation finale de la solution et transfert de connaissances."] } },
  { w: { en: "Summers 2018 – 2022", fr: "Étés 2018 – 2022" }, p: { en: "Côte-d'Or", fr: "Côte-d'Or" }, t: { en: "Seasonal vineyard worker", fr: "Saisonnier viticole" }, k: { en: "Summer jobs", fr: "Emplois saisonniers" },
    s: { en: "Vineyard work across several estates: pruning, bud removal, trellising.", fr: "Travaux de la vigne dans plusieurs domaines : taille, ébourgeonnage, relevage." },
    h: { en: "What it taught me", fr: "Ce que ça m'a apporté" },
    l: { en: ["Discipline, precision and keeping a high standard over long days, which carries over to careful, quality-focused development."], fr: ["Discipline, précision et rigueur sur de longues journées, des qualités que j'applique au développement."] } },
  { w: { en: "Year 9 (3e), 1 week", fr: "3e, 1 semaine" }, p: { en: "Réseaux Concept, Dijon", fr: "Réseaux Concept, Dijon" }, t: { en: "Discovery internship", fr: "Stage de découverte" }, k: { en: "Middle school observation internship", fr: "Stage d'observation de 3e" },
    s: { en: "A week in an IT company: my first look at the job.", fr: "Une semaine dans une entreprise informatique : mon premier aperçu du métier." } },
];
export const EDUCATION: Entry[] = [
  { w: { en: "2019 – 2022", fr: "2019 – 2022" }, p: { en: "University of Burgundy, Dijon", fr: "Université de Bourgogne, Dijon" }, t: { en: "DUT in computer science", fr: "DUT Informatique" }, k: { en: "Two-year technical degree", fr: "Diplôme universitaire de technologie" },
    s: { en: "Software development, systems, networks and databases.", fr: "Développement logiciel, systèmes, réseaux et bases de données." },
    h: { en: "Highlights", fr: "Points clés" },
    l: { en: ["Hands-on work in software architecture, advanced programming, testing, security and optimisation.", "Team project run with an agile method."], fr: ["Pratique de l'architecture logicielle, de la programmation avancée, des tests, de la cybersécurité et de l'optimisation.", "Projet d'équipe mené en méthode agile."] } },
  { w: { en: "2017 – 2019", fr: "2017 – 2019" }, p: { en: "Lycée Eiffel, Dijon", fr: "Lycée Eiffel, Dijon" }, t: { en: "Baccalauréat STI2D", fr: "Baccalauréat STI2D" }, k: { en: "Science and technology for industry and sustainable development", fr: "Sciences et technologies de l'industrie et du développement durable" },
    s: { en: "Foundations in electronics, digital technology, programming and system modelling.", fr: "Bases en électronique, numérique, programmation et modélisation de systèmes." },
    h: { en: "Highlights", fr: "Points clés" },
    l: { en: ["Collaborative technology projects that built autonomy and creativity."], fr: ["Projets technologiques collaboratifs, qui ont développé autonomie et créativité."] } },
];
export const TECH_GROUPS: { k: "front" | "back" | "data" | "tools"; items: string[] }[] = [
  { k: "front", items: ["Vue.js", "React", "Svelte", "Next.js", "Nuxt", "TypeScript"] },
  { k: "back", items: ["Laravel / PHP", "NestJS", "Node.js", "Go", "Spring Boot"] },
  { k: "data", items: ["MySQL", "PostgreSQL"] },
  { k: "tools", items: ["Git", "GitHub", "Docker"] },
];

/* ---------------- Hobbies ---------------- */
export const HOBBIES: { i: string; t: L; d: L }[] = [
  { i: "motorbike", t: { en: "Motorbike", fr: "Moto" }, d: { en: "Riding is where I switch off completely: the road, the landscapes and that feeling of freedom you only get on two wheels. I love long rides and road trips, and last summer I spent ten days crossing Hokkaido.", fr: "C'est là que je décroche vraiment : la route, les paysages et ce sentiment de liberté qu'on ne trouve qu'à moto. J'adore les longues balades et les road trips, et l'été dernier j'ai passé dix jours à traverser Hokkaidō." } },
  { i: "device-gamepad-2", t: { en: "Video games", fr: "Jeux vidéo" }, d: { en: "A passion since I was a kid, from solo adventures that tell a great story to competitive multiplayer, where teamwork and the drive to keep improving make all the difference.", fr: "Une passion depuis l'enfance, des aventures en solo qui racontent une belle histoire jusqu'au multijoueur compétitif, où l'esprit d'équipe et l'envie de progresser font toute la différence." } },
  { i: "camera", t: { en: "Photography", fr: "Photo" }, d: { en: "I'm learning to look at things differently through a lens: landscapes, cities by day and by night, and the moments on the road that are worth keeping.", fr: "J'apprends à regarder les choses autrement à travers l'objectif : paysages, villes de jour comme de nuit, et les moments de route qui méritent d'être gardés." } },
  { i: "plane", t: { en: "Travel", fr: "Voyage" }, d: { en: "Travelling feeds my curiosity. The United States, Japan, South Korea, Iceland: every trip is a chance to discover another culture, other landscapes and another way of living.", fr: "Voyager nourrit ma curiosité. États-Unis, Japon, Corée du Sud, Islande : chaque voyage est l'occasion de découvrir une autre culture, d'autres paysages et une autre façon de vivre." } },
  { i: "movie", t: { en: "Cinema", fr: "Cinéma" }, d: { en: "Films, series and anime: I watch a bit of everything, from big blockbusters to independent films, as long as the story pulls me in.", fr: "Films, séries et animés : je regarde un peu de tout, des gros blockbusters aux films indépendants, du moment que l'histoire m'embarque." } },
];

/* ---------------- Japan trip ---------------- */
export type Photo = { src: string; c: L };
export type Stop = { id: string; n: string; lat: number; lon: number; dates: L; photos: Photo[] };
const ph = (src: string, en: string, fr = en): Photo => ({ src: `/photos/${src}.jpg`, c: { en, fr } });
export const HOK: Stop[] = [
  { id: "chitose", n: "Chitose", lat: 42.8209, lon: 141.6508, dates: { en: "July 4 · arrival", fr: "4 juillet · arrivée" }, photos: [] },
  { id: "otaru", n: "Otaru", lat: 43.1907, lon: 140.9947, dates: { en: "July 4 – 6 · 2 nights", fr: "4 – 6 juillet · 2 nuits" },
    photos: [ph("otaru-1", "Shakotan coast", "Côte de Shakotan"), ph("otaru-2", "Cape Kamui, Shakotan", "Cap Kamui, Shakotan"), ph("otaru-3", "Otaru canal", "Canal d'Otaru")] },
  { id: "rumoi", n: "Rumoi", lat: 43.941, lon: 141.6369, dates: { en: "July 6 – 7 · 1 night", fr: "6 – 7 juillet · 1 nuit" },
    photos: [ph("rumoi-1", "Sunset in Rumoi", "Coucher de soleil à Rumoi"), ph("rumoi-2", "Sea of Japan coast", "Côte de la mer du Japon"), ph("rumoi-3", "Waterfall on the coast road", "Cascade sur la route côtière")] },
  { id: "sounkyo", n: "Sōunkyō", lat: 43.7266, lon: 142.9469, dates: { en: "July 7 – 8 · 1 night", fr: "7 – 8 juillet · 1 nuit" },
    photos: [ph("sounkyo-1", "Sōunkyō gorge", "Gorges de Sōunkyō"), ph("sounkyo-2", "Mountain river", "Rivière de montagne"), ph("sounkyo-3", "Daisetsuzan mountains", "Monts Daisetsuzan")] },
  { id: "shiretoko", n: "Shiretoko", lat: 44.069, lon: 144.9907, dates: { en: "July 8 – 10 · 2 nights", fr: "8 – 10 juillet · 2 nuits" },
    photos: [ph("shiretoko-1", "Oshinkoshin falls", "Cascade Oshinkoshin"), ph("shiretoko-2", "On the road to Shiretoko", "Sur la route de Shiretoko"), ph("shiretoko-3", "Shiretoko cliffs", "Falaises de Shiretoko"), ph("shiretoko-4", "Shiretoko Five Lakes", "Shiretoko Five Lakes")] },
  { id: "kawayu", n: "Kawayu", lat: 43.6372, lon: 144.435, dates: { en: "July 10 – 12 · 2 nights", fr: "10 – 12 juillet · 2 nuits" },
    photos: [ph("kawayu-1", "Kaminoko-ike pond", "Étang Kaminoko-ike"), ph("kawayu-2", "Kaminoko-ike pond", "Étang Kaminoko-ike"), ph("kawayu-3", "Eastern lakes", "Lacs de l'Est")] },
  { id: "akan", n: "Akan", lat: 43.4337, lon: 144.0898, dates: { en: "July 11 · day trip from Kawayu", fr: "11 juillet · journée depuis Kawayu" },
    photos: [ph("akan-1", "Lake Akan", "Lac Akan"), ph("akan-2", "Shrine path", "Chemin de sanctuaire")] },
  { id: "furano", n: "Furano", lat: 43.342, lon: 142.383, dates: { en: "July 12 – 14 · 2 nights", fr: "12 – 14 juillet · 2 nuits" },
    photos: [ph("furano-1", "Riding into Furano at dusk", "Arrivée à Furano au crépuscule"), ph("furano-2", "Lavender fields", "Champs de lavande"), ph("furano-3", "Flower fields", "Champs de fleurs"), ph("furano-4", "Blue Pond, Biei", "Blue Pond, Biei")] },
  { id: "sapporo", n: "Sapporo", lat: 43.0618, lon: 141.3545, dates: { en: "July 14 – 15 · 1 night", fr: "14 – 15 juillet · 1 nuit" },
    photos: [ph("sapporo-1", "Odori Park", "Parc Odori"), ph("sapporo-2", "Sapporo TV Tower", "Tour de télévision de Sapporo")] },
];
export const MOSAIC: Photo[] = [
  ph("rumoi-1", "Sunset in Rumoi", "Coucher de soleil à Rumoi"), ph("otaru-2", "Cape Kamui, Shakotan", "Cap Kamui, Shakotan"),
  ph("furano-2", "Lavender fields, Furano", "Champs de lavande, Furano"), ph("furano-4", "Blue Pond, Biei", "Blue Pond, Biei"), ph("sounkyo-1", "Sōunkyō gorge", "Gorges de Sōunkyō"),
];
export const REGIONS: { k: string; n: string; d: L; how: L; x: L }[] = [
  { k: "hok", n: "Hokkaidō", d: { en: "July 5 – 14", fr: "5 – 14 juillet" }, how: { en: "By motorbike, 10 days", fr: "À moto, 10 jours" }, x: { en: "Otaru, Rumoi, Sōunkyō, Shiretoko, Kawayu, Akan, Furano, Sapporo", fr: "Otaru, Rumoi, Sōunkyō, Shiretoko, Kawayu, Akan, Furano, Sapporo" } },
  { k: "kyu", n: "Kyūshū", d: { en: "July 15 – 21", fr: "15 – 21 juillet" }, how: { en: "On foot", fr: "À pied" }, x: { en: "Fukuoka, Nagasaki, Dazaifu, Takachiho", fr: "Fukuoka, Nagasaki, Dazaifu, Takachiho" } },
  { k: "kyo", n: "Kyōto", d: { en: "July 22 – 26", fr: "22 – 26 juillet" }, how: { en: "On foot", fr: "À pied" }, x: { en: "Temples, Gion, Fushimi Inari", fr: "Temples, Gion, Fushimi Inari" } },
  { k: "tok", n: "Tōkyō", d: { en: "July 27 – 30", fr: "27 – 30 juillet" }, how: { en: "On foot", fr: "À pied" }, x: { en: "Shinjuku, Asakusa, Arakawa, Todoroki", fr: "Shinjuku, Asakusa, Arakawa, Todoroki" } },
];
export const CITY: Record<string, [number, number]> = {
  Fukuoka: [33.5902, 130.4017], Nagasaki: [32.7503, 129.8777], Takachiho: [32.7114, 131.3078], Kyoto: [35.0116, 135.7681], Tokyo: [35.6762, 139.6503], Sapporo: [43.0618, 141.3545],
};
export const HOPS: [string, string][] = [["Sapporo", "Fukuoka"], ["Fukuoka", "Nagasaki"], ["Fukuoka", "Takachiho"], ["Fukuoka", "Kyoto"], ["Kyoto", "Tokyo"]];
