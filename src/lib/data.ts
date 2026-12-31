// ---------------------------------------------------------------------------
// All portfolio content lives here, in French and English. Components read
// the active language through `useLocale()` (src/lib/i18n.tsx).
// Every figure comes from the CV: keep both in sync when one changes.
// ---------------------------------------------------------------------------

export type Locale = "fr" | "en";

// Facts that do not change with the language.
export const profile = {
  name: "Mohamed Amine Mannai",
  firstName: "Mohamed Amine",
  lastName: "Mannai",
  slug: "mohamed-amine-mannai",
  email: "mohamedamine.mannai27@gmail.com",
  github: "mohamed-amine27",
  linkedin: "https://www.linkedin.com/in/medamine-mannai",
  site: "https://mohamed-mannai.vercel.app",
  photo: "/portrait.jpg",
  cv: {
    fr: "/CV_Mohamed_Amine_MANNAI__AI_Engineer.pdf",
    en: "/CV_Mohamed_Amine_MANNAI__AI_Engineer.pdf",
  } as Record<Locale, string>,
  mokaiRepo: "https://github.com/mohamed-amine27/MOKAI",
  mokaiDemo: "https://www.linkedin.com/feed/update/urn:li:activity:7490767522581954561/",
};

// Repo names (case-insensitive) already covered by a case study —
// excluded from the live GitHub list to avoid duplicates.
export const featuredRepoNames = [
  "mokai",
  "code-style-rag",
  "agent-detector",
  "pr-gatekeeper",
  "scelle",
  "d-tection_anomalies",
  "agentai_news",
  "churn_prediction",
  "mlops",
  "farmwise",
  "sentimentanalysisclassification_nlp",
];

export type ProjectCategory = "agents" | "ml" | "data" | "mlops" | "software";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  category: ProjectCategory;
  context: string;
  period: string;
  status?: string;
  stack: string[];
  problem: string;
  built: string[];
  architecture?: string;
  challenges?: string[];
  solution?: string;
  results: { label: string; value: string }[];
  lesson?: string;
  repo?: string;
  demo?: string;
};

export type RoleFit = { role: string; pitch: string; proofs: string[]; projects: string[]; tools: string[] };
export type SkillGroup = { name: string; items: { label: string; detail: string }[] };
export type TimelineItem = { date: string; title: string; org: string; detail: string; kind: "work" | "education" | "project" };

const STACK = {
  mokai: ["Python", "asyncio", "LangGraph", "LangChain", "ReAct", "MCP", "LangSmith", "DeepEval", "SonarCloud", "OSV.dev", "tree-sitter", "Docker", "TypeScript", "WebSocket"],
  rag: ["Python", "LangChain", "LangGraph", "Embeddings", "ChromaDB", "RAG", "GraphRAG"],
  scelle: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "React", "TypeScript", "WebSocket", "Ed25519", "RFC 3161", "AES-GCM", "Docker", "GitHub Actions", "Playwright"],
  anomaly: ["Python", "PyTorch", "TensorFlow", "Anomalib", "ResNet50", "DeepLabV3", "PatchCore", "FastFlow", "DFR", "scikit-learn", "Flask"],
  emotion: ["Python", "Transformers", "Multi-Head Attention", "GRU", "CNN", "ResNet-50", "Flask"],
  churn: ["Python", "Pandas", "NumPy", "Matplotlib", "scikit-learn", "XGBoost", "Random Forest", "SVM", "KNN"],
  mlops: ["MLflow", "FastAPI", "Docker", "Grafana", "Jenkins", "Makefile", "Linux (WSL)"],
};

// ---------------------------------------------------------------------------
// French
// ---------------------------------------------------------------------------

const fr = {
  meta: {
    title: "Mohamed Amine Mannai, AI Engineer",
    description:
      "AI Engineer à Tunis. Je conçois des agents IA et des modèles de Machine Learning mesurés et prêts pour la production. 11 agents livrés en entreprise, revue de code réduite de 85 %.",
  },
  nav: {
    links: [
      { href: "#roles", label: "Profil" },
      { href: "#expertise", label: "Expertise" },
      { href: "#mokai", label: "MOKAI" },
      { href: "#claims", label: "Sinistres" },
      { href: "#experience", label: "Expérience" },
      { href: "#projects", label: "Projets" },
      { href: "#contact", label: "Contact" },
    ],
    cv: "CV",
    skip: "Aller au contenu",
    switchLabel: "Langue du site",
    themeLabel: "Changer de thème",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  hero: {
    role: "AI Engineer",
    availability: "Disponible immédiatement, à Tunis ou à distance",
    statement: "Je conçois des systèmes multi‑agents qui tiennent en production.",
    specialties: "LLM et IA agentique · RAG · Machine Learning · Computer Vision",
    detail:
      "Ingénieur ESPRIT en Data Science et IA. Chez Tritux, j'ai livré MOKAI : 11 agents qui relisent le code comme une équipe d'experts. Je couvre toute la chaîne, des LLM et du RAG aux modèles de vision et de prédiction, jusqu'à l'évaluation et au déploiement.",
    stats: [
      { value: "11", label: "agents livrés en entreprise" },
      { value: "−85%", label: "temps de revue de code" },
      { value: "95%", label: "réussite moyenne par agent" },
      { value: "3", label: "stages en IA et data" },
    ],
    rolesLabel: "Postes visés",
    ctaProjects: "Voir MOKAI en action",
    primary: "Me contacter",
    secondary: "Télécharger le CV",
    certLabel: "Certifications",
    langLabel: "Langues",
    scroll: "Aller au profil",
    photoAlt: "Portrait de Mohamed Amine Mannai",
    sceneLabel: "Visualisation 3D de MOKAI : un orchestrateur relié à 11 agents",
  },
  card: {
    file: "model_card.yaml",
    status: "disponible immédiatement",
    location: "Ariana, Tunisie",
    intendedUse: "usage prévu",
    trainedOn: "entraînement",
    evaluation: "évaluation",
    languages: "langues",
    learning: "en apprentissage",
    trained: [
      "Tritux, AI Engineer, stage PFE (2026)",
      "SaphirConsult, AI & GenAI Engineer (2025)",
      "SaphirConsult, Data Scientist (2024)",
      "ESPRIT, ingénieur Data Science & IA",
    ],
    evals: [
      { label: "temps de revue de code", value: "−85%", bar: 85 },
      { label: "réussite des agents (DeepEval)", value: "~95%", bar: 95 },
      { label: "précision, inspection qualité", value: "97%", bar: 97 },
      { label: "tests automatisés sur Scellé", value: "100+", bar: 100 },
    ],
    langs: "arabe (natif), français (B2), anglais (B2)",
    learningItems: "recherche hybride et re-ranking, LLMOps avec Langfuse",
  },
  sections: {
    roles: { eyebrow: "profil", title: "Un profil, quatre postes.", lead: "Survolez le poste que vous recrutez : ce que je livre dans ce rôle et la preuve chiffrée s'affichent." },
    projects: { eyebrow: "projets", title: "Le problème, la solution, le résultat.", lead: "Chaque fiche se déplie : le problème de départ, ce que j'ai construit, et les chiffres obtenus." },
    mokai: { eyebrow: "projet phare", title: "Comment MOKAI orchestre ses 11 agents.", lead: "Un orchestrateur confie chaque tâche à l'agent expert du domaine. Quatre agents tournent automatiquement, les sept autres à la demande." },
    terminal: { eyebrow: "en action", title: "Une revue de code, vue du terminal.", lead: "Une session type : analyse en parallèle, bascule de modèle en cas de panne, validation du développeur." },
    skills: { eyebrow: "compétences", title: "Ce que je maîtrise, et où je l'ai prouvé.", lead: "Cinq familles de compétences, chacune reliée à un projet réel." },
    graph: { eyebrow: "stack technique", title: "Mes outils, reliés comme je les utilise.", lead: "Chaque lien est un enchaînement réel dans mes projets. Glissez un nœud pour isoler une technologie." },
    path: { eyebrow: "parcours", title: "Parcours académique.", lead: "La formation qui m'a mené du génie logiciel à l'IA, avec les projets menés en équipe." },
    github: { eyebrow: "github", title: "Mes autres dépôts.", lead: "Le code de mes autres projets, chargé en direct, pour juger sur pièce." },
    contact: { eyebrow: "contact", title: "Parlons de votre équipe.", lead: "Disponible immédiatement, sur site à Tunis ou à distance. Écrivez-moi, je réponds sous 24 heures." },
  },
  expertise: {
    title: "Cinq domaines, un même système.",
    lead: "Chaque domaine est prouvé par un projet livré ou en cours.",
    domains: [
      {
        name: "LLM et IA agentique",
        pitch: "Des agents qui raisonnent, appellent des outils et restent fiables quand un modèle tombe en panne.",
        proofs: ["MOKAI : bascule automatique entre SambaNova, Groq, Gemini, OpenRouter et Ollama, prompts compressés", "Agent Detector : boucle ReAct qui raisonne, agit, observe et recommence jusqu'à une réponse sûre", "Agent RAG : code corrigé par un LLM, vérifié avant d'être rendu"],
        tools: ["LangGraph", "ReAct", "DeepEval", "LangSmith"],
      },
      {
        name: "Systèmes multi-agents",
        pitch: "Un orchestrateur qui confie chaque tâche à l'agent expert et garde l'humain dans la boucle.",
        proofs: ["MOKAI : 11 agents coordonnés, livrés en entreprise, revue manuelle réduite de 85 %", "AgentAI News : 3 agents spécialisés (recherche, extraction, analyse) qui vérifient une information"],
        tools: ["LangGraph", "asyncio", "WebSocket", "Docker"],
      },
      {
        name: "RAG et intégration d'outils",
        pitch: "Des réponses ancrées dans des sources réelles, et des agents branchés sur les outils existants.",
        proofs: ["Agent RAG de conformité : environ 900 règles par langage dans ChromaDB", "Agent Detector : 3 outils (analyse syntaxique, extensions, regex) que l'agent choisit lui-même", "AgentAI News : extraction de pages web avec Crawl4AI ; MOKAI : outils standardisés avec MCP"],
        tools: ["ChromaDB", "Embeddings", "MCP", "Crawl4AI"],
      },
      {
        name: "Machine Learning et Deep Learning",
        pitch: "Des modèles comparés sur les bonnes métriques, puis déployés et surveillés.",
        proofs: ["Churn : précision 93 %, ROC-AUC 90 %", "Émotions dans la voix : encodeur Transformer contre GRU, CNN, ResNet-50", "Pipeline MLOps : MLflow, Docker, Jenkins et Grafana"],
        tools: ["PyTorch", "scikit-learn", "XGBoost", "MLflow"],
      },
      {
        name: "Computer Vision",
        pitch: "Détecter et localiser ce que l'œil humain manque, image par image.",
        proofs: ["Inspection qualité : 97 % de précision, F1 = 95 %, défauts localisés avec DeepLabV3", "FarmWise : maladies des plantes détectées à 96 % sur 20 classes, segmentation d'images"],
        tools: ["ResNet50", "DeepLabV3", "PatchCore", "Anomalib"],
      },
    ],
  },
  story: {
    title: "Le cycle complet de MOKAI, en 8 étapes.",
    lead: "Onze agents, un orchestrateur, et le développeur qui garde la décision. Faites défiler : chaque étape allume les agents qui travaillent.",
    steps: [
      { title: "Surveillance en continu", text: "Pendant que le développeur code, le Watcher suit chaque fichier ajouté, modifié ou supprimé, même avant le push, alerte en direct et rédige un rapport.", agents: ["watcher"] },
      { title: "Analyse automatique en parallèle", text: "À la demande d'une revue, quatre agents travaillent en même temps : qualité (SonarCloud), conformité RGPD et PCI-DSS, dépendances vulnérables avec version sûre et score de risque, architecture (cycles, couplage, code mort).", agents: ["sonar", "compliance", "deps", "arch"] },
      { title: "Synthèse et score global", text: "Les rapports remontent dans une mémoire partagée. L'orchestrateur calcule un score global de A à D et propose l'étape suivante, en s'appuyant uniquement sur les rapports réels.", agents: [] },
      { title: "Validation par le développeur", text: "Aucun agent n'en déclenche un autre tout seul : l'orchestrateur propose, le développeur confirme ou refuse chaque action.", agents: [] },
      { title: "Tests et documentation", text: "Sur accord, Test Gen écrit les tests unitaires des modules non couverts et Doc génère la documentation du code.", agents: ["testgen", "doc"] },
      { title: "Génération et correction", text: "Code Gen crée du code, jusqu'à des projets multi-fichiers. Fix corrige les problèmes détectés, après une sauvegarde automatique du fichier d'origine.", agents: ["gen", "fix"] },
      { title: "Impact du changement", text: "Semantic Diff compare la version d'origine et la version corrigée (tree-sitter + LLM) pour mesurer ce que le changement affecte.", agents: ["diff"] },
      { title: "Entretien de revue", text: "L'Interviewer relit le rapport de chaque agent, repère les alertes ignorées, interroge le développeur sur les points flous de l'architecture et enregistre sa validation finale.", agents: ["interviewer"] },
    ] as { title: string; text: string; agents: string[] }[],
    diagramNote: "Version schématique de l'architecture",
  },
  claims: {
    title: "Agent autonome de gestion des sinistres auto.",
    lead: "Mon projet en cours : une chaîne d'agents LangGraph qui traite une déclaration de sinistre, de la réception des documents à la réponse au client, avec validation humaine.",
    status: "En développement",
    flow: [
      { name: "Intake et documents", text: "Reçoit la déclaration, lit les documents et extrait les informations.", state: "building" },
      { name: "Contrat et couverture", text: "Vérifie ce que le contrat couvre pour ce sinistre.", state: "planned" },
      { name: "Enquête", text: "Repère les incohérences et les signaux de fraude.", state: "planned" },
      { name: "Indemnisation", text: "Calcule le montant proposé.", state: "planned" },
      { name: "Communication", text: "Rédige la réponse et clôture le dossier.", state: "planned" },
    ] as { name: string; text: string; state: "building" | "planned" }[],
    human: "Un gestionnaire valide chaque décision avant la réponse au client.",
    legend: { building: "en cours", planned: "prévu" },
  },
  experience: {
    title: "Trois stages, une montée en responsabilité.",
    lead: "De la data science à l'IA agentique en production : ce que j'ai livré dans chaque entreprise, et ce qui a été mesuré.",
    items: [
      {
        company: "Tritux",
        role: "AI Engineer",
        kind: "Stage de fin d'études (PFE)",
        period: "01/2026 – 07/2026",
        mission: "Concevoir et livrer MOKAI, une plateforme multi-agents de revue de code intégrée à VS Code.",
        results: [
          { value: "11", label: "agents livrés" },
          { value: "−85%", label: "temps de revue" },
          { value: "10", label: "développeurs couverts" },
        ],
        bullets: [
          "Conçu et livré 11 agents sur 4 domaines avec LangGraph et MCP, intégrés à SonarQube et VS Code, sur un périmètre de 10 développeurs et 20 modules.",
          "Mis en place une validation croisée par un agent évaluateur, une mémoire partagée des rapports contre les hallucinations et une sauvegarde avant chaque correction.",
          "Réduit le coût et les pannes des appels LLM : prompts compressés, routage entre modèles, bascule automatique entre fournisseurs cloud et Ollama.",
          "Conteneurisé chaque agent (Docker), évalué avec DeepEval et tracé avec LangSmith ; extension VS Code en TypeScript reliée par WebSocket.",
          "Implémenté Agent Detector, un agent ReAct (LangChain) qui identifie le langage d'un projet avec trois outils (analyse syntaxique, extensions, expressions régulières) et le valide avant de conclure ; 14 langages et frameworks pris en charge.",
          "Mis en place PR Gatekeeper : un workflow GitHub Actions qui bloque la fusion d'une branche quand l'agent qualité SonarQube détecte des problèmes.",
          "Piloté le projet en sprints Scrum, de l'analyse du besoin à la livraison, et présenté les avancées au Product Owner.",
        ],
        stack: ["LangGraph", "MCP", "LangSmith", "DeepEval", "Docker", "TypeScript", "WebSocket"],
      },
      {
        company: "SaphirConsult",
        role: "AI & GenAI Engineer",
        kind: "Stage d'été",
        period: "06/2025 – 08/2025",
        mission: "Construire un agent RAG qui met le code en conformité avec les standards officiels de chaque langage.",
        results: [
          { value: "~900", label: "règles par langage" },
          { value: "3", label: "niveaux d'analyse" },
        ],
        bullets: [
          "Construit une base ChromaDB de 3 guides de style par langage (environ 300 règles chacun), interrogée selon le langage, le style choisi et le contexte du code.",
          "Conçu un graphe LangGraph à 3 niveaux (syntaxique, sémantique, contextuel) qui détecte les écarts de style.",
          "Développé la génération du code corrigé, vérifiée avant livraison ; un nouveau guide s'ajoute par simple ingestion.",
        ],
        stack: ["LangChain", "LangGraph", "ChromaDB", "Embeddings", "RAG"],
      },
      {
        company: "SaphirConsult",
        role: "Data Scientist",
        kind: "Stage d'été",
        period: "06/2024 – 08/2024",
        mission: "Remplacer l'inspection manuelle des pièces par un système de détection d'anomalies.",
        results: [
          { value: "97%", label: "précision" },
          { value: "−80%", label: "temps d'analyse" },
          { value: "−70%", label: "pertes" },
        ],
        bullets: [
          "Conçu un système de détection d'anomalies pour le contrôle qualité, du prétraitement des images et des données capteurs jusqu'au déploiement.",
          "Comparé des modèles supervisés et non supervisés (ResNet50, DeepLabV3, DFR, FastFlow, PatchCore) : 97 % de précision, F1 = 95 %.",
          "Déployé le modèle retenu derrière une API REST Flask, avec un suivi continu en production.",
        ],
        stack: ["PyTorch", "TensorFlow", "Anomalib", "scikit-learn", "Flask"],
      },
    ],
  },
  academic: {
    degrees: [
      {
        school: "ESPRIT",
        degree: "Diplôme d'ingénieur en informatique, spécialité Data Science et IA",
        period: "09/2023 – 07/2026",
        text: "IA et données : Machine Learning, Deep Learning, Computer Vision, NLP et NLP avancé, IA générative et agentique, systèmes RAG, MLOps. Ingénierie et management : langages de programmation, conception de systèmes logiciels, réseaux informatiques, gestion de projet et compréhension des enjeux business.",
        role: "Dans chaque projet en équipe, chef de projet et chef d'équipe : je conçois le projet, découpe le travail en tâches et les répartis, réponds de la version finale et présente la livraison devant le jury.",
        projects: [
          { name: "FarmWise", period: "02/2025 – 05/2025", text: "Plateforme d'agriculture intelligente, en équipe que j'ai dirigée : détection des maladies des plantes (96 % sur 20 classes), segmentation d'images, GAN qui prédit le stade de croissance suivant, LSTM pour les rendements, CI/CD Jenkins et Docker.", repo: "https://github.com/mohamed-amine27/Farmwise" },
          { name: "AgentAI News", period: "10/2025 – 12/2025", text: "Système multi-agents de recherche web qui distingue les vraies informations des fausses : recherche, scraping avec Crawl4AI, analyse.", slug: "agentai-news" },
          { name: "Prédiction du churn", period: "10/2024 – 12/2024", text: "Cinq algorithmes comparés, précision 93 %, ROC-AUC 90 %.", slug: "churn" },
          { name: "Émotions dans la voix", period: "03/2025 – 05/2025", text: "Encodeur Transformer comparé à GRU, CNN et ResNet-50.", slug: "emotion-recognition" },
          { name: "Pipeline MLOps", period: "11/2024 – 12/2024", text: "MLflow, FastAPI, Docker, Jenkins et Grafana.", slug: "mlops-pipeline" },
        ] as { name: string; period: string; text: string; slug?: string; repo?: string }[],
      },
      {
        school: "Faculté des Sciences de Bizerte",
        degree: "Licence en génie logiciel",
        period: "09/2020 – 06/2023",
        text: "Formation en génie logiciel, conclue par un projet de fin d'études en développement web.",
        projects: [
          { name: "Projet de fin d'études", period: "2023", text: "Application web MERN de gestion des routeurs du département informatique." },
        ] as { name: string; period: string; text: string; slug?: string; repo?: string }[],
      },
    ],
    projectsLabel: "Projets académiques",
    open: "Voir la fiche",
  },
  roleUi: { proofs: "Preuves :", deliver: "Ce que je livre", evidence: "Ce qui le prouve", hint: "Survolez ou parcourez un poste" },
  roles: [
    {
      role: "AI Engineer",
      pitch: "Je mets des agents LLM en production : ils utilisent vos outils, résistent aux pannes de modèles et sont évalués avant chaque livraison.",
      proofs: [
        "MOKAI : 11 agents livrés chez Tritux, temps de revue manuelle réduit de 85 %",
        "Agent Detector : agent ReAct qui choisit lui-même ses 3 outils et valide sa réponse avant de conclure",
        "AgentAI News : 3 agents qui cherchent, extraient et analysent des sources web pour repérer les fausses informations",
        "Agent RAG : code mis en conformité avec environ 900 règles officielles par langage",
      ],
      projects: ["mokai", "agent-detector", "agentai-news", "rag-code-standards"],
      tools: ["LangGraph", "LangChain", "MCP", "DeepEval"],
    },
    {
      role: "ML Engineer",
      pitch: "Je fais passer un modèle du notebook à un service surveillé : API, conteneur, suivi des versions et monitoring.",
      proofs: [
        "Inspection qualité servie par une API Flask : 97 % de précision, suivie en production",
        "Pipeline MLOps : expériences suivies avec MLflow, API conteneurisée, CI/CD Jenkins, monitoring Grafana",
        "PR Gatekeeper : la fusion est bloquée automatiquement quand la qualité du code baisse",
        "FarmWise : modèles déployés avec une CI/CD Jenkins et Docker",
      ],
      projects: ["anomaly-detection", "mlops-pipeline", "pr-gatekeeper"],
      tools: ["PyTorch", "MLflow", "Docker", "GitHub Actions"],
    },
    {
      role: "Data Scientist",
      pitch: "Je transforme des données métier en décision, avec des métriques qui reflètent le coût réel d'une erreur.",
      proofs: [
        "Churn : 5 algorithmes comparés, précision 93 %, ROC-AUC 90 %",
        "Défauts industriels : F1 de 95 % sur des données déséquilibrées",
        "FarmWise : maladies de plantes reconnues à 96 % sur 20 classes, rendements prédits avec un LSTM",
        "Émotions dans la voix : 4 architectures comparées sur le même protocole",
      ],
      projects: ["churn", "anomaly-detection", "emotion-recognition"],
      tools: ["Pandas", "scikit-learn", "XGBoost", "SQL"],
    },
    {
      role: "Software Engineer",
      pitch: "Je livre des applications complètes et testées, du schéma de base de données jusqu'à l'interface.",
      proofs: [
        "Scellé en production : FastAPI, PostgreSQL, React, plus de 100 tests automatisés",
        "Extension VS Code en TypeScript reliée à un serveur Python par WebSocket (MOKAI)",
        "PR Gatekeeper : contrôle qualité intégré au workflow GitHub Actions",
        "Licence : application web MERN de gestion des routeurs d'un département",
      ],
      projects: ["scelle", "mokai", "pr-gatekeeper"],
      tools: ["FastAPI", "PostgreSQL", "React", "TypeScript"],
    },
  ] as RoleFit[],
  projectUi: {
    categories: [
      { id: "all", label: "Tous" },
      { id: "agents", label: "IA générative" },
      { id: "ml", label: "Machine Learning" },
      { id: "data", label: "Data Science" },
      { id: "mlops", label: "MLOps" },
      { id: "software", label: "Logiciel" },
    ] as { id: ProjectCategory | "all"; label: string }[],
    filterLabel: "Filtrer les projets",
    open: "Voir le détail",
    close: "Masquer le détail",
    problem: "Le problème",
    built: "Ce que j'ai construit",
    architecture: "Architecture",
    challenges: "Difficultés techniques",
    solution: "Solution",
    results: "Résultats mesurés",
    lesson: "Ce que j'en retiens",
    stack: "Technologies",
    code: "Voir le code",
    demo: "Voir la démo vidéo",
    empty: "Aucun projet dans cette catégorie.",
  },
  projects: [
    {
      slug: "mokai",
      title: "MOKAI",
      subtitle: "Plateforme multi-agents de revue de code dans VS Code",
      summary:
        "11 agents IA relisent le code comme une équipe d'experts : qualité, sécurité, conformité RGPD et PCI-DSS, dépendances, architecture, tests et documentation. Les verdicts s'affichent en direct dans VS Code.",
      category: "agents",
      context: "Tritux, stage PFE",
      period: "01/2026 – 07/2026",
      status: "Livré en entreprise",
      stack: STACK.mokai,
      problem:
        "La revue manuelle prenait du temps sur quatre axes : qualité, conformité, dépendances et architecture. L'équipe n'avait pas d'expert dédié à chaque domaine. Le code était peu testé, des dépendances vulnérables passaient inaperçues et les nouveaux arrivants mettaient du temps à comprendre l'architecture.",
      built: [
        "Qualité du code, 6 agents : analyse statique SonarCloud, conformité RGPD et PCI-DSS, génération de tests et de documentation, génération et correction de code à la demande.",
        "Architecture, 2 agents : cycles de dépendances, couplage excessif, code mort, et impact d'un changement entre deux versions grâce au semantic diff.",
        "Dépendances, 1 agent : vulnérabilités connues via OSV.dev, licences, versions obsolètes, version sûre recommandée et score de risque.",
        "Interaction et surveillance, 2 agents : un watcher qui suit les changements en direct, même avant le push, et un interviewer qui dialogue avec le développeur et enregistre sa validation.",
        "Coût et disponibilité des appels LLM : prompts compressés, modèle léger ou puissant selon la tâche, bascule automatique entre SambaNova, Groq, Gemini, OpenRouter et Ollama.",
        "Chaque agent tourne dans son conteneur Docker et passe une évaluation DeepEval sur la qualité, le coût, les hallucinations et la latence.",
      ],
      architecture:
        "LangGraph pilote les agents automatiques, une boucle ReAct pilote les agents à la demande et MCP standardise l'accès aux outils. Chaque agent a son propre contexte ; une mémoire partagée des rapports ancre les réponses dans les données réelles. Aucun agent n'en déclenche un autre sans l'accord du développeur, et une sauvegarde est écrite avant chaque correction.",
      challenges: [
        "Faire cohabiter 11 agents aux cycles de vie différents sans bloquer l'interface du développeur.",
        "Garder le service disponible quand un fournisseur LLM tombe ou dépasse la limite de récursion.",
        "Empêcher l'orchestrateur d'inventer des résultats à partir de rapports volumineux.",
      ],
      solution:
        "Un contrat commun à tous les agents (aucune exception levée, statut lisible par la machine), un dictionnaire de modèles avec bascule automatique, et des réponses relues depuis les rapports sur disque plutôt que depuis la mémoire du modèle.",
      results: [
        { label: "agents spécialisés", value: "11" },
        { label: "temps de revue manuelle", value: "−85%" },
        { label: "réussite des tâches", value: "~95%" },
        { label: "latence par agent", value: "30 s – 1 min 30" },
      ],
      lesson:
        "Un contrat d'erreur strict entre agents a évité plus de régressions que n'importe quel réglage de prompt.",
      repo: profile.mokaiRepo,
      demo: profile.mokaiDemo,
    },
    {
      slug: "rag-code-standards",
      title: "Agent RAG de conformité du code",
      subtitle: "Mise en conformité automatique avec les standards officiels",
      summary:
        "Un agent RAG multi-langages détecte les écarts de style et génère une version du code conforme au guide choisi, à partir d'environ 900 règles par langage.",
      category: "agents",
      context: "SaphirConsult, stage",
      period: "06/2025 – 08/2025",
      stack: STACK.rag,
      repo: "https://github.com/mohamed-amine27/code-style-rag",
      problem:
        "Faire respecter des standards officiels sur un code hétérogène, avec plusieurs langages et plusieurs guides de style, sans réécrire chaque règle à la main.",
      built: [
        "Une base ChromaDB de 3 guides par langage, environ 300 règles chacun.",
        "Un graphe LangGraph à 3 niveaux d'analyse : syntaxique, sémantique et contextuel.",
        "Une génération de code corrigé, vérifiée avant d'être rendue.",
        "Un nouveau guide s'ajoute par simple ingestion, sans réentraînement.",
      ],
      architecture:
        "Les guides sont découpés, vectorisés et indexés. Les règles utiles sont retrouvées selon le langage, le style choisi et le contexte du code, puis le LLM produit le code corrigé.",
      challenges: [
        "Découper des documents longs sans perdre le contexte des règles.",
        "Empêcher le LLM d'inventer des règles absentes des guides.",
      ],
      solution:
        "Un découpage par section logique, et un prompt qui n'autorise que les règles réellement retrouvées.",
      results: [
        { label: "règles par langage", value: "~900" },
        { label: "niveaux d'analyse", value: "3" },
      ],
      lesson: "Le découpage des documents pèse plus sur la qualité d'un RAG que le choix du modèle d'embedding.",
    },
    {
      slug: "agent-detector",
      title: "Agent Detector",
      subtitle: "Détection des langages et frameworks d'un projet",
      summary: "Un agent ReAct qui identifie le langage d'un projet : il choisit lui-même ses outils, vérifie le résultat et recommence jusqu'à être sûr. Il reconnaît 14 langages et frameworks.",
      category: "agents",
      context: "Tritux, stage PFE",
      period: "2026",
      stack: ["Python", "LangChain", "ReAct"],
      problem: "Avant d'analyser un projet, il faut savoir dans quels langages et avec quels frameworks il est écrit. Une seule méthode de détection se trompe trop souvent.",
      built: [
        "Trois outils de détection : analyse syntaxique du code, extension des fichiers, expressions régulières propres à chaque langage.",
        "Boucle ReAct : l'agent raisonne, choisit l'outil adapté, l'applique, observe le résultat et valide le langage, ou recommence jusqu'à une détection sûre.",
        "Des règles par langage guident les outils et rendent la décision plus fiable.",
        "Prise en charge de 14 langages et frameworks.",
      ],
      architecture: "Agent LangChain en boucle ReAct (raisonner, agir, observer) avec trois outils complémentaires : l'analyse syntaxique propose un langage, l'extension des fichiers ou les expressions régulières le confirment.",
      results: [{ label: "langages et frameworks", value: "14" }],
      repo: "https://github.com/mohamed-amine27/Agent-Detector",
    },
    {
      slug: "pr-gatekeeper",
      title: "PR Gatekeeper",
      subtitle: "Bloquer la fusion d'un code de mauvaise qualité",
      summary: "Un workflow GitHub Actions qui lit les résultats de l'agent qualité (SonarQube) et bloque la fusion tant que le projet contient des problèmes.",
      category: "mlops",
      context: "Tritux, stage PFE",
      period: "2026",
      stack: ["GitHub Actions", "SonarQube", "CI/CD"],
      problem: "Empêcher qu'un code de mauvaise qualité soit fusionné dans la branche principale.",
      built: ["Récupération des résultats de l'agent qualité SonarQube dans le workflow.", "Fusion bloquée quand la qualité est insuffisante ou que le projet contient des problèmes."],
      results: [],
      repo: "https://github.com/mohamed-amine27/pr-gatekeeper",
    },
    {
      slug: "scelle",
      title: "Scellé",
      subtitle: "Preuves numériques impossibles à falsifier",
      summary:
        "Une application web en production : les victimes horodatent leurs photos, vidéos et documents, prouvent qu'ils n'ont jamais été modifiés et les partagent en sécurité avec un avocat ou une association.",
      category: "software",
      context: "Projet personnel, réalisé seul",
      period: "12/2026",
      status: "En production",
      stack: STACK.scelle,
      repo: "https://github.com/mohamed-amine27/scelle",
      problem:
        "Une preuve numérique perd sa valeur si l'on ne peut pas montrer quand elle a été créée et qu'elle est restée intacte. Les victimes ont besoin d'un outil simple, sûr et utilisable sans compétences techniques.",
      built: [
        "Une vérification en un clic, sans compte, utilisable par un juge par exemple.",
        "Un espace partagé pour 6 rôles : messagerie en temps réel, rapports signés, délais légaux avec rappels par e-mail, capture photo hors ligne.",
        "Une protection des données : fichiers chiffrés, double authentification, comptes professionnels sur invitation, journal des actions.",
        "Plus de 100 tests automatisés, 15 parcours testés dans le navigateur et une CI/CD qui contrôle les vulnérabilités.",
      ],
      architecture:
        "Chaque fichier reçoit une empreinte SHA-256, inscrite dans un registre chaîné, signé (Ed25519) et horodaté par une autorité indépendante (RFC 3161). Backend FastAPI et PostgreSQL, frontend React et TypeScript, mises à jour en direct par WebSocket.",
      challenges: [
        "Rendre visible toute modification ou antidatation d'une preuve.",
        "Tout faire depuis l'interface, sans terminal, y compris l'installation.",
      ],
      solution:
        "Un registre chaîné signé et horodaté par un tiers, et une administration entièrement dans le navigateur.",
      results: [
        { label: "tests automatisés", value: "100+" },
        { label: "parcours testés", value: "15" },
        { label: "rôles utilisateurs", value: "6" },
      ],
      lesson:
        "Une application réelle se juge sur ce que l'utilisateur fait sans aide : chaque opération doit exister dans l'interface.",
    },
    {
      slug: "anomaly-detection",
      title: "Détection d'anomalies industrielles",
      subtitle: "Contrôle qualité par vision par ordinateur",
      summary:
        "Un système d'inspection qui détecte et localise les pièces défectueuses sur une ligne de production, du prétraitement des images au déploiement.",
      category: "ml",
      context: "SaphirConsult, stage Data Scientist",
      period: "06/2024 – 08/2024",
      stack: STACK.anomaly,
      repo: "https://github.com/mohamed-amine27/D-tection_Anomalies",
      problem:
        "L'inspection manuelle était lente et coûteuse, et il existait peu d'exemples de défauts étiquetés pour entraîner un modèle.",
      built: [
        "Un pipeline de données : prétraitement, normalisation, augmentation, batching.",
        "Une approche supervisée en deux étapes : classification ResNet50, puis segmentation des défauts avec DeepLabV3 (F1 = 92 %, IoU = 67 %).",
        "Une approche sans étiquettes : DFR, FastFlow et PatchCore comparés avec Anomalib.",
        "Une application Flask pour envoyer une image et voir la prédiction en direct.",
      ],
      architecture:
        "Les deux approches sont évaluées sur les mêmes données ; le modèle retenu est servi par une API REST Flask et surveillé en production.",
      challenges: [
        "Comparer équitablement des approches supervisées et non supervisées sur des données déséquilibrées.",
        "Limiter les défauts critiques non détectés.",
      ],
      solution:
        "Des métriques adaptées au déséquilibre (précision, F1, IoU) plutôt qu'une accuracy brute.",
      results: [
        { label: "précision", value: "97%" },
        { label: "F1-score", value: "95%" },
        { label: "temps d'analyse manuelle", value: "−80%" },
        { label: "pertes", value: "−70%" },
      ],
      lesson: "Sur des données déséquilibrées, la métrique choisie compte autant que le modèle.",
    },
    {
      slug: "agentai-news",
      title: "AgentAI News",
      subtitle: "Agents de recherche web contre les fausses informations",
      summary: "Un système multi-agents qui cherche, lit et analyse des sources sur le web pour distinguer une vraie information d'une fausse.",
      category: "agents",
      context: "ESPRIT, projet académique",
      period: "10/2025 – 12/2025",
      stack: ["Python", "LangChain", "Crawl4AI", "Multi-agents"],
      problem: "Vérifier une information demande de trouver des sources, de les lire et de les comparer : un travail long à la main.",
      built: [
        "Agent de recherche : trouve les 5 liens les plus pertinents pour chaque recherche.",
        "Agent de scraping : extrait le contenu des liens avec Crawl4AI.",
        "Agent d'analyse : examine les contenus pour juger si l'information est vraie ou fausse.",
      ],
      results: [
        { label: "agents spécialisés", value: "3" },
        { label: "liens par recherche", value: "5" },
      ],
      repo: "https://github.com/mohamed-amine27/AgentAI_NEWS",
    },
    {
      slug: "emotion-recognition",
      title: "Émotions dans la voix",
      subtitle: "Classification d'émotions à partir de signaux audio",
      summary:
        "Un modèle de Deep Learning reconnaît l'émotion d'un locuteur dans un enregistrement, grâce à un encodeur Transformer à attention multi-têtes.",
      category: "ml",
      context: "ESPRIT, projet académique",
      period: "03/2025 – 05/2025",
      stack: STACK.emotion,
      repo: "https://github.com/mohamed-amine27/SentimentAnalysisClassification_NLP",
      problem:
        "Reconnaître l'émotion d'un locuteur à partir de sa voix, une brique utile pour analyser des conversations.",
      built: [
        "Un encodeur Transformer comparé à des modèles GRU, CNN et ResNet-50 sur le même protocole.",
        "Une application Flask : on envoie un enregistrement et on reçoit l'émotion prédite.",
      ],
      architecture: "Le modèle retenu après comparaison est servi par une application Flask.",
      challenges: ["Capturer des dépendances longues dans le signal audio."],
      solution: "L'attention multi-têtes, comparée aux modèles récurrents et convolutifs.",
      results: [],
      lesson: "Comparer plusieurs familles de modèles évite de choisir l'architecture à la mode plutôt que la plus fiable.",
    },
    {
      slug: "churn",
      title: "Prédiction du churn client",
      subtitle: "Repérer les clients prêts à partir",
      summary:
        "Un modèle prédit les clients à risque de départ, après feature engineering, optimisation des hyperparamètres et comparaison de cinq algorithmes.",
      category: "data",
      context: "ESPRIT, projet académique",
      period: "10/2024 – 12/2024",
      stack: STACK.churn,
      repo: "https://github.com/mohamed-amine27/churn_prediction",
      problem: "Repérer à l'avance les clients susceptibles de partir pour cibler la fidélisation.",
      built: [
        "Préparation des données et feature engineering.",
        "Comparaison de KNN, SVM, arbre de décision, Random Forest et XGBoost.",
        "Évaluation par rapport de classification, matrice de confusion et ROC-AUC.",
      ],
      architecture: "Un pipeline scikit-learn de bout en bout, de la préparation à la sélection du modèle.",
      challenges: ["Choisir des métriques qui reflètent le coût d'un client manqué."],
      solution: "Comparer les modèles sur la précision, le F1 et le ROC-AUC, pas seulement l'accuracy.",
      results: [
        { label: "précision", value: "93%" },
        { label: "ROC-AUC", value: "90%" },
        { label: "F1-score", value: "90%" },
      ],
      lesson: "Le feature engineering a apporté plus que le changement d'algorithme.",
    },
    {
      slug: "mlops-pipeline",
      title: "Pipeline MLOps",
      subtitle: "Du notebook au service surveillé",
      summary:
        "Un pipeline qui industrialise le cycle de vie d'un modèle : suivi des expériences, API conteneurisée, CI/CD et monitoring.",
      category: "mlops",
      context: "ESPRIT, projet académique",
      period: "11/2024 – 12/2024",
      stack: STACK.mlops,
      repo: "https://github.com/mohamed-amine27/MLOPS",
      problem: "Passer d'un modèle de notebook à un service déployé et surveillé, de façon reproductible.",
      built: [
        "Chaque expérience suivie et versionnée avec MLflow.",
        "Une API FastAPI conteneurisée avec Docker et surveillée dans Grafana.",
        "Jobs et CI/CD orchestrés avec Jenkins, un seul Makefile pour construire, tester et déployer.",
      ],
      architecture: "MLflow, FastAPI, Docker, Jenkins et Grafana sous Linux (WSL).",
      challenges: ["Reproduire le même environnement en local et en conteneur."],
      solution: "Des images Docker versionnées alignées sur les runs MLflow.",
      results: [],
      lesson: "Automatiser le déploiement tôt, même avant d'avoir un bon modèle, évite la dette d'intégration.",
    },
  ] as Project[],
  mokai: {
    domains: {
      quality: "Qualité du code, 6 agents",
      architecture: "Architecture, 2 agents",
      deps: "Dépendances, 1 agent",
      interaction: "Interaction et surveillance, 2 agents",
    },
    autoLegend: "trait plein : lancé automatiquement",
    orchestrator: "Orchestrateur",
    memory: "mémoire partagée des rapports",
    agents: {
      sonar: "analyse statique",
      compliance: "RGPD, PCI-DSS",
      testgen: "tests unitaires",
      doc: "documentation",
      gen: "multi-fichiers",
      fix: "correction",
      arch: "cycles, couplage",
      diff: "impact d'un changement",
      deps: "OSV.dev, score",
      watcher: "suivi en direct",
      interviewer: "dialogue",
    } as Record<string, string>,
    diagramLabel: "Architecture de MOKAI : un orchestrateur et 11 agents spécialisés",
    stepsTitle: "Le cycle d'une revue",
    steps: [
      "Le développeur ouvre son projet : quatre agents l'analysent en parallèle.",
      "L'orchestrateur résume les résultats et propose l'étape suivante.",
      "Rien ne s'exécute sans l'accord du développeur. Une sauvegarde précède chaque correction.",
    ],
    terminalTitle: "exemple de session",
    replay: "Rejouer",
    terminal: [
      { prompt: "$", text: "mokai review ./payments-api" },
      { text: "4 agents lancés en parallèle", tone: "dim" },
      { text: "✓ sonarqube      12 problèmes, dont 2 bloquants", tone: "ok" },
      { text: "✓ compliance     1 donnée personnelle écrite en clair dans les logs", tone: "ok" },
      { text: "✓ dep_risk       requests 2.19 vulnérable, passer en 2.32 (risque 7,4/10)", tone: "ok" },
      { text: "✓ architecture   1 cycle de dépendances", tone: "ok" },
      { text: "! fournisseur indisponible, bascule vers un autre modèle", tone: "warn" },
      { text: "score global : B", tone: "accent" },
      { prompt: "?", text: "Générer les tests des 3 modules non couverts ? [o/N] o" },
      { text: "✓ testgen        18 tests générés, sauvegarde écrite", tone: "ok" },
    ] as { prompt?: string; text: string; tone?: "dim" | "ok" | "warn" | "accent" }[],
  },
  skills: [
    {
      name: "IA générative et agents",
      items: [
        { label: "Systèmes multi-agents", detail: "LangGraph, ReAct, CrewAI. 11 agents coordonnés dans MOKAI." },
        { label: "Tool calling", detail: "MCP, intégration d'API et de services existants." },
        { label: "RAG", detail: "ChromaDB, Pinecone, FAISS, embeddings. Agent de conformité du code." },
        { label: "LLM", detail: "SambaNova, Groq, Gemini, OpenRouter, Mistral, OpenAI API, Ollama." },
      ],
    },
    {
      name: "Évaluation et fiabilité",
      items: [
        { label: "Évaluation LLM", detail: "DeepEval, RAGAS : qualité, coût, hallucinations, latence." },
        { label: "Observabilité", detail: "Traçage de bout en bout avec LangSmith." },
        { label: "Garde-fous", detail: "Réponses ancrées dans les données, sauvegarde avant correction, validation humaine." },
        { label: "Coût et latence", detail: "Prompts compressés, routage entre modèles, bascule en cas de panne." },
      ],
    },
    {
      name: "Machine Learning et Data Science",
      items: [
        { label: "Deep Learning", detail: "PyTorch, TensorFlow. Vision (ResNet50, DeepLabV3, PatchCore) et audio (Transformer, GRU)." },
        { label: "Machine Learning", detail: "scikit-learn, XGBoost, feature engineering, optimisation des hyperparamètres." },
        { label: "Données", detail: "Pandas, NumPy, SQL, PySpark, visualisation." },
      ],
    },
    {
      name: "MLOps et déploiement",
      items: [
        { label: "Conteneurs", detail: "Docker, un conteneur par agent ou par modèle." },
        { label: "CI/CD", detail: "GitHub Actions, Jenkins, SonarCloud." },
        { label: "Suivi et monitoring", detail: "MLflow, Grafana, Airflow. APIs FastAPI et Flask." },
      ],
    },
    {
      name: "Développement logiciel",
      items: [
        { label: "Backend", detail: "Python, FastAPI, SQLAlchemy, PostgreSQL, WebSocket." },
        { label: "Frontend", detail: "React, TypeScript, extension VS Code." },
        { label: "Tests", detail: "pytest, Playwright. Plus de 100 tests sur Scellé." },
      ],
    },
  ] as SkillGroup[],
  timelineUi: { work: "Expérience", education: "Formation", project: "Projet" },
  timeline: [
    { date: "12/2026", title: "Mise en production de Scellé", org: "Projet personnel", kind: "project", detail: "Application de preuves numériques, conçue, développée et déployée seul." },
    { date: "01/2026 – 07/2026", title: "AI Engineer, stage PFE", org: "Tritux", kind: "work", detail: "Conception et livraison de MOKAI. Temps de revue manuelle réduit de 85 %." },
    { date: "06/2025 – 08/2025", title: "AI & GenAI Engineer, stage d'été", org: "SaphirConsult", kind: "work", detail: "Agent RAG de conformité du code, environ 900 règles par langage." },
    { date: "02/2025 – 05/2025", title: "Data Scientist et ML Engineer, FarmWise", org: "ESPRIT, projet d'équipe", kind: "project", detail: "Agriculture intelligente : détection de maladies à 96 % sur 20 classes, GAN, LSTM, CI/CD." },
    { date: "06/2024 – 08/2024", title: "Data Scientist, stage d'été", org: "SaphirConsult", kind: "work", detail: "Inspection qualité par vision : 97 % de précision, analyse manuelle réduite de 80 %." },
    { date: "09/2023 – 07/2026", title: "Diplôme d'ingénieur, Data Science et IA", org: "ESPRIT", kind: "education", detail: "Spécialisation en IA appliquée et systèmes de données." },
    { date: "09/2020 – 06/2023", title: "Licence en génie logiciel", org: "Faculté des Sciences de Bizerte", kind: "education", detail: "Bases du développement logiciel." },
  ] as TimelineItem[],
  graph: {
    groups: { core: "Langages", orchestration: "Agents et évaluation", llm: "LLM et RAG", ml: "Machine Learning", infra: "MLOps et backend", web: "Web et extension" },
  },
  languages: [
    { name: "Arabe", level: "natif" },
    { name: "Français", level: "B2" },
    { name: "Anglais", level: "B2" },
  ],
  certificates: ["AWS Academy Graduate, Cloud Foundations", "NVIDIA, Building Transformer-Based NLP Applications"],
  certificatesTitle: "Certifications",
  github: {
    loading: "Chargement des dépôts…",
    error: "GitHub ne répond pas pour l'instant. Retrouvez tous les dépôts sur",
    empty: "Aucun autre dépôt public pour l'instant. Voir le profil sur",
    noDescription: "Pas de description.",
    all: "Tous",
    profile: "Voir le profil GitHub",
  },
  contact: {
    email: "Écrire un e-mail",
    cv: "Télécharger le CV",
    linkedin: "LinkedIn",
    github: "GitHub",
    copy: "Copier l'adresse",
    copied: "Adresse copiée",
  },
  footer: {
    line: "Portfolio de Mohamed Amine Mannai, AI Engineer à Tunis.",
    built: "Fait avec Next.js et TypeScript.",
  },
};

export type Content = typeof fr;

// ---------------------------------------------------------------------------
// English
// ---------------------------------------------------------------------------

const en: Content = {
  meta: {
    title: "Mohamed Amine Mannai, AI Engineer",
    description:
      "AI Engineer based in Tunis. I build AI agents and Machine Learning models that are measured and ready for production. 11 agents shipped in industry, code review time cut by 85%.",
  },
  nav: {
    links: [
      { href: "#roles", label: "Profile" },
      { href: "#expertise", label: "Expertise" },
      { href: "#mokai", label: "MOKAI" },
      { href: "#claims", label: "Claims" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
      { href: "#contact", label: "Contact" },
    ],
    cv: "Resume",
    skip: "Skip to content",
    switchLabel: "Site language",
    themeLabel: "Switch theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    role: "AI Engineer",
    availability: "Available now, in Tunis or remote",
    statement: "I build multi‑agent systems that hold up in production.",
    specialties: "LLMs and agentic AI · RAG · Machine Learning · Computer Vision",
    detail:
      "ESPRIT engineer in Data Science and AI. At Tritux I shipped MOKAI: 11 agents that review code like a team of experts. I cover the whole chain, from LLMs and RAG to vision and predictive models, through evaluation and deployment.",
    stats: [
      { value: "11", label: "agents shipped in industry" },
      { value: "−85%", label: "code review time" },
      { value: "95%", label: "average success per agent" },
      { value: "3", label: "internships in AI and data" },
    ],
    rolesLabel: "Open to roles",
    ctaProjects: "See MOKAI in action",
    primary: "Get in touch",
    secondary: "Download resume",
    certLabel: "Certifications",
    langLabel: "Languages",
    scroll: "Go to profile",
    photoAlt: "Portrait of Mohamed Amine Mannai",
    sceneLabel: "3D view of MOKAI: one orchestrator connected to 11 agents",
  },
  card: {
    file: "model_card.yaml",
    status: "available now",
    location: "Ariana, Tunisia",
    intendedUse: "intended use",
    trainedOn: "trained on",
    evaluation: "evaluation",
    languages: "languages",
    learning: "currently learning",
    trained: [
      "Tritux, AI Engineer, final-year internship (2026)",
      "SaphirConsult, AI & GenAI Engineer (2025)",
      "SaphirConsult, Data Scientist (2024)",
      "ESPRIT, engineering degree, Data Science & AI",
    ],
    evals: [
      { label: "code review time", value: "−85%", bar: 85 },
      { label: "agent task success (DeepEval)", value: "~95%", bar: 95 },
      { label: "precision, quality inspection", value: "97%", bar: 97 },
      { label: "automated tests on Scellé", value: "100+", bar: 100 },
    ],
    langs: "Arabic (native), French (B2), English (B2)",
    learningItems: "hybrid search and re-ranking, LLMOps with Langfuse",
  },
  sections: {
    roles: { eyebrow: "profile", title: "One profile, four roles.", lead: "Hover the role you are hiring for: what I deliver in that role and the measured proof appear." },
    projects: { eyebrow: "projects", title: "The problem, the solution, the result.", lead: "Each card opens up: the starting problem, what I built, and the numbers it reached." },
    mokai: { eyebrow: "flagship project", title: "How MOKAI orchestrates its 11 agents.", lead: "An orchestrator hands each task to the agent that owns the domain. Four agents run automatically, the other seven on demand." },
    terminal: { eyebrow: "in action", title: "A code review, seen from the terminal.", lead: "A typical session: parallel analysis, model failover during an outage, developer approval." },
    skills: { eyebrow: "skills", title: "What I master, and where I proved it.", lead: "Five skill families, each tied to a real project." },
    graph: { eyebrow: "tech stack", title: "My tools, linked the way I use them.", lead: "Every link is a real chain in my projects. Drag a node to isolate a technology." },
    path: { eyebrow: "education", title: "Education.", lead: "The training that took me from software engineering to AI, with the team projects along the way." },
    github: { eyebrow: "github", title: "My other repositories.", lead: "The code behind my other projects, loaded live, so you can judge for yourself." },
    contact: { eyebrow: "contact", title: "Let's talk about your team.", lead: "Available now, on site in Tunis or remote. Email me and I'll reply within 24 hours." },
  },
  expertise: {
    title: "Five domains, one system.",
    lead: "Each domain is backed by a shipped or ongoing project.",
    domains: [
      {
        name: "LLMs and agentic AI",
        pitch: "Agents that reason, call tools and stay reliable when a model goes down.",
        proofs: ["MOKAI: automatic failover across SambaNova, Groq, Gemini, OpenRouter and Ollama, compressed prompts", "Agent Detector: a ReAct loop that reasons, acts, observes and retries until it is sure", "RAG agent: code corrected by an LLM, checked before it is returned"],
        tools: ["LangGraph", "ReAct", "DeepEval", "LangSmith"],
      },
      {
        name: "Multi-agent systems",
        pitch: "An orchestrator that hands each task to the right expert and keeps a human in the loop.",
        proofs: ["MOKAI: 11 coordinated agents, shipped in industry, manual review cut by 85%", "AgentAI News: 3 specialized agents (search, extraction, analysis) that check a piece of news"],
        tools: ["LangGraph", "asyncio", "WebSocket", "Docker"],
      },
      {
        name: "RAG and tool integration",
        pitch: "Answers grounded in real sources, and agents plugged into existing tools.",
        proofs: ["Code compliance RAG agent: about 900 rules per language in ChromaDB", "Agent Detector: 3 tools (syntactic analysis, extensions, regex) the agent picks itself", "AgentAI News: web page extraction with Crawl4AI; MOKAI: standardized tools with MCP"],
        tools: ["ChromaDB", "Embeddings", "MCP", "Crawl4AI"],
      },
      {
        name: "Machine Learning and Deep Learning",
        pitch: "Models compared on the right metrics, then deployed and monitored.",
        proofs: ["Churn: 93% precision, 90% ROC-AUC", "Emotions in speech: Transformer encoder versus GRU, CNN, ResNet-50", "MLOps pipeline: MLflow, Docker, Jenkins and Grafana"],
        tools: ["PyTorch", "scikit-learn", "XGBoost", "MLflow"],
      },
      {
        name: "Computer Vision",
        pitch: "Detecting and locating what the human eye misses, image by image.",
        proofs: ["Quality inspection: 97% precision, F1 = 95%, defects located with DeepLabV3", "FarmWise: plant diseases detected at 96% across 20 classes, image segmentation"],
        tools: ["ResNet50", "DeepLabV3", "PatchCore", "Anomalib"],
      },
    ],
  },
  story: {
    title: "The full MOKAI cycle, in 8 steps.",
    lead: "Eleven agents, one orchestrator, and the developer keeps the final say. Scroll: each step lights up the agents at work.",
    steps: [
      { title: "Continuous monitoring", text: "While the developer codes, the Watcher follows every file added, changed or deleted, even before the push, raises live alerts and writes a report.", agents: ["watcher"] },
      { title: "Automatic parallel analysis", text: "When a review is requested, four agents run at once: quality (SonarCloud), GDPR and PCI-DSS compliance, vulnerable dependencies with a safe version and risk score, architecture (cycles, coupling, dead code).", agents: ["sonar", "compliance", "deps", "arch"] },
      { title: "Summary and overall score", text: "Reports flow into a shared memory. The orchestrator computes an overall A-to-D score and suggests the next step, relying only on the actual reports.", agents: [] },
      { title: "Developer approval", text: "No agent triggers another on its own: the orchestrator proposes, the developer confirms or declines each action.", agents: [] },
      { title: "Tests and documentation", text: "Once approved, Test Gen writes unit tests for uncovered modules and Doc generates the code documentation.", agents: ["testgen", "doc"] },
      { title: "Generation and fixes", text: "Code Gen writes code, up to multi-file projects. Fix corrects the detected issues, after an automatic backup of the original file.", agents: ["gen", "fix"] },
      { title: "Change impact", text: "Semantic Diff compares the original and corrected versions (tree-sitter + LLM) to measure what the change affects.", agents: ["diff"] },
      { title: "Review interview", text: "The Interviewer reads every agent's report, spots ignored alerts, questions the developer on unclear parts of the architecture and records the final approval.", agents: ["interviewer"] },
    ],
    diagramNote: "Schematic view of the architecture",
  },
  claims: {
    title: "Autonomous car insurance claims agent.",
    lead: "My current project: a chain of LangGraph agents that handles a claim, from receiving the documents to answering the customer, with human approval.",
    status: "In development",
    flow: [
      { name: "Intake and documents", text: "Receives the claim, reads the documents and extracts the details.", state: "building" },
      { name: "Policy and coverage", text: "Checks what the policy covers for this claim.", state: "planned" },
      { name: "Investigation", text: "Spots inconsistencies and fraud signals.", state: "planned" },
      { name: "Compensation", text: "Computes the proposed amount.", state: "planned" },
      { name: "Communication", text: "Writes the reply and closes the file.", state: "planned" },
    ],
    human: "A claims handler approves every decision before the customer gets a reply.",
    legend: { building: "in progress", planned: "planned" },
  },
  experience: {
    title: "Three internships, growing responsibility.",
    lead: "From data science to agentic AI in production: what I delivered at each company, and what was measured.",
    items: [
      {
        company: "Tritux",
        role: "AI Engineer",
        kind: "Final-year internship",
        period: "01/2026 – 07/2026",
        mission: "Design and ship MOKAI, a multi-agent code review platform built into VS Code.",
        results: [
          { value: "11", label: "agents shipped" },
          { value: "−85%", label: "review time" },
          { value: "10", label: "developers covered" },
        ],
        bullets: [
          "Designed and shipped 11 agents across 4 domains with LangGraph and MCP, integrated with SonarQube and VS Code, for 10 developers and 20 modules.",
          "Built cross-validation by an evaluator agent, a shared report memory against hallucinations, and a backup before every automatic fix.",
          "Cut the cost and outages of LLM calls: compressed prompts, model routing, automatic failover between cloud providers and Ollama.",
          "Containerized every agent (Docker), evaluated it with DeepEval and traced it with LangSmith; VS Code extension in TypeScript over WebSocket.",
          "Built Agent Detector, a ReAct agent (LangChain) that identifies a project's language with three tools (syntactic analysis, file extensions, regular expressions) and validates it before concluding; 14 languages and frameworks supported.",
          "Set up PR Gatekeeper: a GitHub Actions workflow that blocks a branch merge when the SonarQube quality agent finds issues.",
          "Led the project in Scrum sprints, from requirements to delivery, and presented progress to the Product Owner.",
        ],
        stack: ["LangGraph", "MCP", "LangSmith", "DeepEval", "Docker", "TypeScript", "WebSocket"],
      },
      {
        company: "SaphirConsult",
        role: "AI & GenAI Engineer",
        kind: "Summer internship",
        period: "06/2025 – 08/2025",
        mission: "Build a RAG agent that brings code in line with each language's official standards.",
        results: [
          { value: "~900", label: "rules per language" },
          { value: "3", label: "analysis levels" },
        ],
        bullets: [
          "Built a ChromaDB base of 3 style guides per language (about 300 rules each), queried by language, chosen style and code context.",
          "Designed a 3-level LangGraph graph (syntactic, semantic, contextual) that detects style violations.",
          "Developed generation of corrected code, checked before delivery; a new guide is added by ingestion alone.",
        ],
        stack: ["LangChain", "LangGraph", "ChromaDB", "Embeddings", "RAG"],
      },
      {
        company: "SaphirConsult",
        role: "Data Scientist",
        kind: "Summer internship",
        period: "06/2024 – 08/2024",
        mission: "Replace manual part inspection with an anomaly detection system.",
        results: [
          { value: "97%", label: "precision" },
          { value: "−80%", label: "analysis time" },
          { value: "−70%", label: "losses" },
        ],
        bullets: [
          "Designed an anomaly detection system for quality control, from image and sensor data preprocessing to deployment.",
          "Compared supervised and unsupervised models (ResNet50, DeepLabV3, DFR, FastFlow, PatchCore): 97% precision, F1 = 95%.",
          "Deployed the selected model behind a Flask REST API, with continuous monitoring in production.",
        ],
        stack: ["PyTorch", "TensorFlow", "Anomalib", "scikit-learn", "Flask"],
      },
    ],
  },
  academic: {
    degrees: [
      {
        school: "ESPRIT",
        degree: "Engineering degree in computer science, Data Science and AI",
        period: "09/2023 – 07/2026",
        text: "AI and data: Machine Learning, Deep Learning, Computer Vision, NLP and advanced NLP, generative and agentic AI, RAG systems, MLOps. Engineering and management: programming languages, software systems design, computer networks, project management and business understanding.",
        role: "In every team project, project lead and team lead: I design the project, break the work into tasks and assign them, own the final version and present the delivery to the jury.",
        projects: [
          { name: "FarmWise", period: "02/2025 – 05/2025", text: "Smart-agriculture platform built by a team I led: plant disease detection (96% across 20 classes), image segmentation, a GAN predicting the next growth stage, LSTM for yields, Jenkins and Docker CI/CD.", repo: "https://github.com/mohamed-amine27/Farmwise" },
          { name: "AgentAI News", period: "10/2025 – 12/2025", text: "Multi-agent web research system that tells true news from fake: search, scraping with Crawl4AI, analysis.", slug: "agentai-news" },
          { name: "Churn prediction", period: "10/2024 – 12/2024", text: "Five algorithms compared, 93% precision, 90% ROC-AUC.", slug: "churn" },
          { name: "Emotions in speech", period: "03/2025 – 05/2025", text: "Transformer encoder compared with GRU, CNN and ResNet-50.", slug: "emotion-recognition" },
          { name: "MLOps pipeline", period: "11/2024 – 12/2024", text: "MLflow, FastAPI, Docker, Jenkins and Grafana.", slug: "mlops-pipeline" },
        ],
      },
      {
        school: "Faculty of Sciences of Bizerte",
        degree: "Bachelor's in software engineering",
        period: "09/2020 – 06/2023",
        text: "Software engineering degree, completed with a final-year web development project.",
        projects: [
          { name: "Final-year project", period: "2023", text: "MERN web application to manage the computer science department's routers." },
        ],
      },
    ],
    projectsLabel: "Academic projects",
    open: "Open the case study",
  },
  roleUi: { proofs: "Proof:", deliver: "What I deliver", evidence: "What proves it", hint: "Hover or scroll through a role" },
  roles: [
    {
      role: "AI Engineer",
      pitch: "I put LLM agents into production: they use your tools, survive model outages and are evaluated before every release.",
      proofs: [
        "MOKAI: 11 agents shipped at Tritux, manual review time cut by 85%",
        "Agent Detector: a ReAct agent that picks its own 3 tools and validates its answer before concluding",
        "AgentAI News: 3 agents that search, extract and analyze web sources to spot fake news",
        "RAG agent: code brought in line with about 900 official rules per language",
      ],
      projects: ["mokai", "agent-detector", "agentai-news", "rag-code-standards"],
      tools: ["LangGraph", "LangChain", "MCP", "DeepEval"],
    },
    {
      role: "ML Engineer",
      pitch: "I take a model from notebook to monitored service: API, container, version tracking and monitoring.",
      proofs: [
        "Quality inspection served by a Flask API: 97% precision, monitored in production",
        "MLOps pipeline: experiments tracked in MLflow, containerized API, Jenkins CI/CD, Grafana monitoring",
        "PR Gatekeeper: merges are blocked automatically when code quality drops",
        "FarmWise: models deployed with Jenkins and Docker CI/CD",
      ],
      projects: ["anomaly-detection", "mlops-pipeline", "pr-gatekeeper"],
      tools: ["PyTorch", "MLflow", "Docker", "GitHub Actions"],
    },
    {
      role: "Data Scientist",
      pitch: "I turn business data into decisions, with metrics that reflect the real cost of an error.",
      proofs: [
        "Churn: 5 algorithms compared, 93% precision, 90% ROC-AUC",
        "Industrial defects: F1 of 95% on imbalanced data",
        "FarmWise: plant diseases recognized at 96% across 20 classes, yields predicted with an LSTM",
        "Emotions in speech: 4 architectures compared under the same protocol",
      ],
      projects: ["churn", "anomaly-detection", "emotion-recognition"],
      tools: ["Pandas", "scikit-learn", "XGBoost", "SQL"],
    },
    {
      role: "Software Engineer",
      pitch: "I ship complete, tested applications, from the database schema to the interface.",
      proofs: [
        "Scellé in production: FastAPI, PostgreSQL, React, 100+ automated tests",
        "VS Code extension in TypeScript connected to a Python server over WebSocket (MOKAI)",
        "PR Gatekeeper: quality control built into the GitHub Actions workflow",
        "Bachelor's: MERN web application to manage a department's routers",
      ],
      projects: ["scelle", "mokai", "pr-gatekeeper"],
      tools: ["FastAPI", "PostgreSQL", "React", "TypeScript"],
    },
  ],
  projectUi: {
    categories: [
      { id: "all", label: "All" },
      { id: "agents", label: "Generative AI" },
      { id: "ml", label: "Machine Learning" },
      { id: "data", label: "Data Science" },
      { id: "mlops", label: "MLOps" },
      { id: "software", label: "Software" },
    ],
    filterLabel: "Filter projects",
    open: "Show details",
    close: "Hide details",
    problem: "The problem",
    built: "What I built",
    architecture: "Architecture",
    challenges: "Technical challenges",
    solution: "Solution",
    results: "Measured results",
    lesson: "What I learned",
    stack: "Technologies",
    code: "View the code",
    demo: "Watch the video demo",
    empty: "No project in this category.",
  },
  projects: [
    {
      slug: "mokai",
      title: "MOKAI",
      subtitle: "Multi-agent code review platform inside VS Code",
      summary:
        "11 AI agents review code like a team of experts: quality, security, GDPR and PCI-DSS compliance, dependencies, architecture, tests and documentation. Verdicts appear live in VS Code.",
      category: "agents",
      context: "Tritux, final-year internship",
      period: "01/2026 – 07/2026",
      status: "Shipped in industry",
      stack: STACK.mokai,
      problem:
        "Manual review was slow across four areas: quality, compliance, dependencies and architecture. The team had no dedicated expert for each one. Code was poorly tested, vulnerable dependencies went unnoticed, and newcomers took a long time to understand the architecture.",
      built: [
        "Code quality, 6 agents: SonarCloud static analysis, GDPR and PCI-DSS compliance, test and documentation generation, on-demand code generation and fixing.",
        "Architecture, 2 agents: dependency cycles, excessive coupling, dead code, and the impact of a change between two versions through semantic diff.",
        "Dependencies, 1 agent: known vulnerabilities through OSV.dev, licenses, outdated versions, a recommended safe version and a risk score.",
        "Interaction and monitoring, 2 agents: a watcher that follows changes live, even before a push, and an interviewer that talks with the developer and records their approval.",
        "Cost and uptime of LLM calls: compressed prompts, a light or strong model depending on the task, automatic failover across SambaNova, Groq, Gemini, OpenRouter and Ollama.",
        "Each agent runs in its own Docker container and is evaluated with DeepEval on quality, cost, hallucinations and latency.",
      ],
      architecture:
        "LangGraph drives the automatic agents, a ReAct loop drives the on-demand ones, and MCP standardizes tool access. Each agent keeps its own context; a shared report memory grounds answers in real data. No agent triggers another without the developer's approval, and a backup is written before every fix.",
      challenges: [
        "Running 11 agents with different lifecycles without blocking the developer's interface.",
        "Staying available when an LLM provider goes down or hits its recursion limit.",
        "Stopping the orchestrator from inventing results out of large reports.",
      ],
      solution:
        "A contract shared by every agent (no exceptions raised, a machine-readable status), a model dictionary with automatic failover, and answers re-read from the reports on disk instead of the model's memory.",
      results: [
        { label: "specialized agents", value: "11" },
        { label: "manual review time", value: "−85%" },
        { label: "task success", value: "~95%" },
        { label: "latency per agent", value: "30 s – 1 min 30" },
      ],
      lesson: "A strict error contract between agents prevented more regressions than any prompt tweak.",
      repo: profile.mokaiRepo,
      demo: profile.mokaiDemo,
    },
    {
      slug: "rag-code-standards",
      title: "RAG agent for code compliance",
      subtitle: "Automatic compliance with official coding standards",
      summary:
        "A multi-language RAG agent detects style violations and generates a compliant version of the code, based on about 900 rules per language.",
      category: "agents",
      context: "SaphirConsult, internship",
      period: "06/2025 – 08/2025",
      stack: STACK.rag,
      repo: "https://github.com/mohamed-amine27/code-style-rag",
      problem:
        "Enforcing official standards across a mixed codebase, several languages and several style guides, without rewriting every rule by hand.",
      built: [
        "A ChromaDB base with 3 guides per language, about 300 rules each.",
        "A 3-level LangGraph analysis graph: syntactic, semantic and contextual.",
        "Generation of corrected code, checked before it is returned.",
        "New guides are added by ingestion alone, without retraining.",
      ],
      architecture:
        "Guides are chunked, embedded and indexed. Relevant rules are retrieved by language, chosen style and code context, then the LLM produces the corrected code.",
      challenges: [
        "Chunking long documents without losing the context of each rule.",
        "Stopping the LLM from inventing rules that are not in the guides.",
      ],
      solution: "Chunking by logical section, and a prompt that only allows rules that were actually retrieved.",
      results: [
        { label: "rules per language", value: "~900" },
        { label: "analysis levels", value: "3" },
      ],
      lesson: "Chunking matters more to RAG quality than the choice of embedding model.",
    },
    {
      slug: "agent-detector",
      title: "Agent Detector",
      subtitle: "Detecting a project's languages and frameworks",
      summary: "A ReAct agent that identifies a project's language: it picks its own tools, checks the result and tries again until it is sure. It recognizes 14 languages and frameworks.",
      category: "agents",
      context: "Tritux, final-year internship",
      period: "2026",
      stack: ["Python", "LangChain", "ReAct"],
      problem: "Before analyzing a project, you need to know which languages and frameworks it is written with. A single detection method is wrong too often.",
      built: [
        "Three detection tools: syntactic analysis of the code, file extensions, language-specific regular expressions.",
        "ReAct loop: the agent reasons, picks the right tool, applies it, observes the result and validates the language, or tries again until detection is certain.",
        "Per-language rules guide the tools and make the decision more reliable.",
        "Support for 14 languages and frameworks.",
      ],
      architecture: "A LangChain agent in a ReAct loop (reason, act, observe) with three complementary tools: syntactic analysis proposes a language, file extensions or regular expressions confirm it.",
      results: [{ label: "languages and frameworks", value: "14" }],
      repo: "https://github.com/mohamed-amine27/Agent-Detector",
    },
    {
      slug: "pr-gatekeeper",
      title: "PR Gatekeeper",
      subtitle: "Blocking the merge of low-quality code",
      summary: "A GitHub Actions workflow that reads the quality agent's results (SonarQube) and blocks the merge while the project has issues.",
      category: "mlops",
      context: "Tritux, final-year internship",
      period: "2026",
      stack: ["GitHub Actions", "SonarQube", "CI/CD"],
      problem: "Keeping low-quality code from being merged into the main branch.",
      built: ["Fetches the SonarQube quality agent's results inside the workflow.", "Blocks the merge when quality is too low or the project has issues."],
      results: [],
      repo: "https://github.com/mohamed-amine27/pr-gatekeeper",
    },
    {
      slug: "scelle",
      title: "Scellé",
      subtitle: "Tamper-proof digital evidence",
      summary:
        "A web application in production: victims timestamp their photos, videos and documents, prove they were never altered, and share them securely with a lawyer or an association.",
      category: "software",
      context: "Personal project, built alone",
      period: "12/2026",
      status: "In production",
      stack: STACK.scelle,
      repo: "https://github.com/mohamed-amine27/scelle",
      problem:
        "Digital evidence loses its value if you cannot show when it was created and that it stayed intact. Victims need a tool that is simple, secure and usable without technical skills.",
      built: [
        "One-click verification without an account, usable by a judge for example.",
        "A shared workspace for 6 roles: real-time messaging, signed reports, legal deadlines with email reminders, offline photo capture.",
        "Data protection: encrypted files, two-factor authentication, invitation-only professional accounts, an action log.",
        "100+ automated tests, 15 browser-tested journeys and CI/CD with vulnerability checks.",
      ],
      architecture:
        "Each file gets a SHA-256 fingerprint, recorded in a chained register that is signed (Ed25519) and timestamped by an independent authority (RFC 3161). FastAPI and PostgreSQL backend, React and TypeScript frontend, live updates over WebSocket.",
      challenges: [
        "Making any alteration or backdating of evidence visible.",
        "Doing everything from the interface, installation included, with no terminal.",
      ],
      solution: "A chained register signed and timestamped by a third party, and administration entirely in the browser.",
      results: [
        { label: "automated tests", value: "100+" },
        { label: "tested journeys", value: "15" },
        { label: "user roles", value: "6" },
      ],
      lesson: "A real application is judged by what users can do without help: every operation must exist in the interface.",
    },
    {
      slug: "anomaly-detection",
      title: "Industrial anomaly detection",
      subtitle: "Computer-vision quality inspection",
      summary:
        "An inspection system that detects and locates defective parts on a production line, from image preprocessing to deployment.",
      category: "ml",
      context: "SaphirConsult, Data Scientist internship",
      period: "06/2024 – 08/2024",
      stack: STACK.anomaly,
      repo: "https://github.com/mohamed-amine27/D-tection_Anomalies",
      problem: "Manual inspection was slow and costly, and few labeled defects were available for training.",
      built: [
        "A data pipeline: preprocessing, normalization, augmentation, batching.",
        "A two-stage supervised approach: ResNet50 classification, then defect segmentation with DeepLabV3 (F1 = 92%, IoU = 67%).",
        "A label-free approach: DFR, FastFlow and PatchCore compared with Anomalib.",
        "A Flask application to upload an image and see the prediction live.",
      ],
      architecture: "Both approaches are evaluated on the same data; the selected model is served by a Flask REST API and monitored in production.",
      challenges: [
        "Comparing supervised and unsupervised approaches fairly on imbalanced data.",
        "Keeping missed critical defects to a minimum.",
      ],
      solution: "Metrics suited to class imbalance (precision, F1, IoU) instead of raw accuracy.",
      results: [
        { label: "precision", value: "97%" },
        { label: "F1-score", value: "95%" },
        { label: "manual analysis time", value: "−80%" },
        { label: "losses", value: "−70%" },
      ],
      lesson: "On imbalanced data, the metric you choose matters as much as the model.",
    },
    {
      slug: "agentai-news",
      title: "AgentAI News",
      subtitle: "Web research agents against fake news",
      summary: "A multi-agent system that searches, reads and analyzes web sources to tell true news from fake news.",
      category: "agents",
      context: "ESPRIT, academic project",
      period: "10/2025 – 12/2025",
      stack: ["Python", "LangChain", "Crawl4AI", "Multi-agent"],
      problem: "Checking a piece of news means finding sources, reading them and comparing them: slow work by hand.",
      built: [
        "Search agent: finds the 5 most relevant links for each search.",
        "Scraping agent: extracts the content of the links with Crawl4AI.",
        "Analysis agent: examines the content to judge whether the news is true or fake.",
      ],
      results: [
        { label: "specialized agents", value: "3" },
        { label: "links per search", value: "5" },
      ],
      repo: "https://github.com/mohamed-amine27/AgentAI_NEWS",
    },
    {
      slug: "emotion-recognition",
      title: "Emotions in speech",
      subtitle: "Emotion classification from audio signals",
      summary:
        "A Deep Learning model recognizes a speaker's emotion in a recording, using a Transformer encoder with multi-head attention.",
      category: "ml",
      context: "ESPRIT, academic project",
      period: "03/2025 – 05/2025",
      stack: STACK.emotion,
      repo: "https://github.com/mohamed-amine27/SentimentAnalysisClassification_NLP",
      problem: "Recognizing a speaker's emotion from their voice, a useful building block for conversation analysis.",
      built: [
        "A Transformer encoder compared with GRU, CNN and ResNet-50 models under the same protocol.",
        "A Flask application: send a recording, get the predicted emotion back.",
      ],
      architecture: "The model selected after comparison is served by a Flask application.",
      challenges: ["Capturing long-range dependencies in the audio signal."],
      solution: "Multi-head attention, compared with recurrent and convolutional models.",
      results: [],
      lesson: "Comparing several model families keeps you from picking the trendy architecture over the most reliable one.",
    },
    {
      slug: "churn",
      title: "Customer churn prediction",
      subtitle: "Spotting customers about to leave",
      summary:
        "A model predicts which customers are likely to leave, after feature engineering, hyperparameter tuning and a comparison of five algorithms.",
      category: "data",
      context: "ESPRIT, academic project",
      period: "10/2024 – 12/2024",
      stack: STACK.churn,
      repo: "https://github.com/mohamed-amine27/churn_prediction",
      problem: "Identifying customers likely to leave early enough to target retention.",
      built: [
        "Data preparation and feature engineering.",
        "Comparison of KNN, SVM, decision tree, Random Forest and XGBoost.",
        "Evaluation with a classification report, confusion matrix and ROC-AUC.",
      ],
      architecture: "An end-to-end scikit-learn pipeline, from preparation to model selection.",
      challenges: ["Choosing metrics that reflect the cost of a missed customer."],
      solution: "Comparing models on precision, F1 and ROC-AUC, not accuracy alone.",
      results: [
        { label: "precision", value: "93%" },
        { label: "ROC-AUC", value: "90%" },
        { label: "F1-score", value: "90%" },
      ],
      lesson: "Feature engineering brought more than switching algorithms.",
    },
    {
      slug: "mlops-pipeline",
      title: "MLOps pipeline",
      subtitle: "From notebook to monitored service",
      summary:
        "A pipeline that industrializes a model's lifecycle: experiment tracking, a containerized API, CI/CD and monitoring.",
      category: "mlops",
      context: "ESPRIT, academic project",
      period: "11/2024 – 12/2024",
      stack: STACK.mlops,
      repo: "https://github.com/mohamed-amine27/MLOPS",
      problem: "Turning a notebook model into a deployed, monitored service, reproducibly.",
      built: [
        "Every experiment tracked and versioned with MLflow.",
        "A FastAPI service containerized with Docker and monitored in Grafana.",
        "Jobs and CI/CD orchestrated with Jenkins, one Makefile to build, test and deploy.",
      ],
      architecture: "MLflow, FastAPI, Docker, Jenkins and Grafana on Linux (WSL).",
      challenges: ["Reproducing the same environment locally and in a container."],
      solution: "Versioned Docker images aligned with MLflow runs.",
      results: [],
      lesson: "Automating deployment early, even before you have a good model, avoids integration debt.",
    },
  ],
  mokai: {
    domains: {
      quality: "Code quality, 6 agents",
      architecture: "Architecture, 2 agents",
      deps: "Dependencies, 1 agent",
      interaction: "Interaction and monitoring, 2 agents",
    },
    autoLegend: "solid line: runs automatically",
    orchestrator: "Orchestrator",
    memory: "shared report memory",
    agents: {
      sonar: "static analysis",
      compliance: "GDPR, PCI-DSS",
      testgen: "unit tests",
      doc: "documentation",
      gen: "multi-file",
      fix: "fixes",
      arch: "cycles, coupling",
      diff: "change impact",
      deps: "OSV.dev, score",
      watcher: "live tracking",
      interviewer: "dialogue",
    },
    diagramLabel: "MOKAI architecture: one orchestrator and 11 specialized agents",
    stepsTitle: "How a review runs",
    steps: [
      "The developer opens a project: four agents analyze it in parallel.",
      "The orchestrator summarizes the results and suggests the next step.",
      "Nothing runs without the developer's approval. A backup comes before every fix.",
    ],
    terminalTitle: "sample session",
    replay: "Replay",
    terminal: [
      { prompt: "$", text: "mokai review ./payments-api" },
      { text: "4 agents started in parallel", tone: "dim" },
      { text: "✓ sonarqube      12 issues, 2 blocking", tone: "ok" },
      { text: "✓ compliance     1 personal field written to logs in clear text", tone: "ok" },
      { text: "✓ dep_risk       requests 2.19 vulnerable, upgrade to 2.32 (risk 7.4/10)", tone: "ok" },
      { text: "✓ architecture   1 dependency cycle", tone: "ok" },
      { text: "! provider unavailable, switching to another model", tone: "warn" },
      { text: "overall score: B", tone: "accent" },
      { prompt: "?", text: "Generate tests for the 3 uncovered modules? [y/N] y" },
      { text: "✓ testgen        18 tests generated, backup written", tone: "ok" },
    ],
  },
  skills: [
    {
      name: "Generative AI and agents",
      items: [
        { label: "Multi-agent systems", detail: "LangGraph, ReAct, CrewAI. 11 agents coordinated in MOKAI." },
        { label: "Tool calling", detail: "MCP, integration with existing APIs and services." },
        { label: "RAG", detail: "ChromaDB, Pinecone, FAISS, embeddings. Code compliance agent." },
        { label: "LLMs", detail: "SambaNova, Groq, Gemini, OpenRouter, Mistral, OpenAI API, Ollama." },
      ],
    },
    {
      name: "Evaluation and reliability",
      items: [
        { label: "LLM evaluation", detail: "DeepEval, RAGAS: quality, cost, hallucinations, latency." },
        { label: "Observability", detail: "End-to-end tracing with LangSmith." },
        { label: "Guardrails", detail: "Answers grounded in data, backup before fixes, human approval." },
        { label: "Cost and latency", detail: "Compressed prompts, model routing, failover on outages." },
      ],
    },
    {
      name: "Machine Learning and Data Science",
      items: [
        { label: "Deep Learning", detail: "PyTorch, TensorFlow. Vision (ResNet50, DeepLabV3, PatchCore) and audio (Transformer, GRU)." },
        { label: "Machine Learning", detail: "scikit-learn, XGBoost, feature engineering, hyperparameter tuning." },
        { label: "Data", detail: "Pandas, NumPy, SQL, PySpark, visualization." },
      ],
    },
    {
      name: "MLOps and deployment",
      items: [
        { label: "Containers", detail: "Docker, one container per agent or model." },
        { label: "CI/CD", detail: "GitHub Actions, Jenkins, SonarCloud." },
        { label: "Tracking and monitoring", detail: "MLflow, Grafana, Airflow. FastAPI and Flask APIs." },
      ],
    },
    {
      name: "Software engineering",
      items: [
        { label: "Backend", detail: "Python, FastAPI, SQLAlchemy, PostgreSQL, WebSocket." },
        { label: "Frontend", detail: "React, TypeScript, VS Code extension." },
        { label: "Testing", detail: "pytest, Playwright. 100+ tests on Scellé." },
      ],
    },
  ],
  timelineUi: { work: "Experience", education: "Education", project: "Project" },
  timeline: [
    { date: "12/2026", title: "Scellé goes live", org: "Personal project", kind: "project", detail: "Digital evidence application, designed, built and deployed alone." },
    { date: "01/2026 – 07/2026", title: "AI Engineer, final-year internship", org: "Tritux", kind: "work", detail: "Designed and shipped MOKAI. Manual review time cut by 85%." },
    { date: "06/2025 – 08/2025", title: "AI & GenAI Engineer, summer internship", org: "SaphirConsult", kind: "work", detail: "RAG agent for code compliance, about 900 rules per language." },
    { date: "02/2025 – 05/2025", title: "Data Scientist and ML Engineer, FarmWise", org: "ESPRIT, team project", kind: "project", detail: "Smart agriculture: disease detection at 96% across 20 classes, GAN, LSTM, CI/CD." },
    { date: "06/2024 – 08/2024", title: "Data Scientist, summer internship", org: "SaphirConsult", kind: "work", detail: "Vision-based quality inspection: 97% precision, manual analysis cut by 80%." },
    { date: "09/2023 – 07/2026", title: "Engineering degree, Data Science and AI", org: "ESPRIT", kind: "education", detail: "Specialization in applied AI and data systems." },
    { date: "09/2020 – 06/2023", title: "Bachelor's in software engineering", org: "Faculty of Sciences of Bizerte", kind: "education", detail: "Foundations of software development." },
  ],
  graph: {
    groups: { core: "Languages", orchestration: "Agents and evaluation", llm: "LLMs and RAG", ml: "Machine Learning", infra: "MLOps and backend", web: "Web and extension" },
  },
  languages: [
    { name: "Arabic", level: "native" },
    { name: "French", level: "B2" },
    { name: "English", level: "B2" },
  ],
  certificates: ["AWS Academy Graduate, Cloud Foundations", "NVIDIA, Building Transformer-Based NLP Applications"],
  certificatesTitle: "Certifications",
  github: {
    loading: "Loading repositories…",
    error: "GitHub is not responding right now. See every repository on",
    empty: "No other public repository yet. See the profile on",
    noDescription: "No description.",
    all: "All",
    profile: "View GitHub profile",
  },
  contact: {
    email: "Send an email",
    cv: "Download resume",
    linkedin: "LinkedIn",
    github: "GitHub",
    copy: "Copy address",
    copied: "Address copied",
  },
  footer: {
    line: "Portfolio of Mohamed Amine Mannai, AI Engineer in Tunis.",
    built: "Built with Next.js and TypeScript.",
  },
};

export const content: Record<Locale, Content> = { fr, en };

// ---------------------------------------------------------------------------
// Skill graph (proper names, same in both languages)
// ---------------------------------------------------------------------------

export type SkillNode = { id: string; label: string; group: "core" | "orchestration" | "llm" | "ml" | "infra" | "web" };
export type SkillEdge = { source: string; target: string };

export const skillNodes: SkillNode[] = [
  { id: "python", label: "Python", group: "core" },
  { id: "typescript", label: "TypeScript", group: "core" },
  { id: "sql", label: "SQL", group: "core" },
  { id: "langgraph", label: "LangGraph", group: "orchestration" },
  { id: "langchain", label: "LangChain", group: "orchestration" },
  { id: "react-agents", label: "Agents ReAct", group: "orchestration" },
  { id: "mcp", label: "MCP", group: "orchestration" },
  { id: "eval", label: "DeepEval / RAGAS", group: "orchestration" },
  { id: "langsmith", label: "LangSmith", group: "orchestration" },
  { id: "rag", label: "RAG", group: "llm" },
  { id: "chromadb", label: "ChromaDB", group: "llm" },
  { id: "llms", label: "LLMs multi-fournisseurs", group: "llm" },
  { id: "ollama", label: "Ollama", group: "llm" },
  { id: "pytorch", label: "PyTorch", group: "ml" },
  { id: "sklearn", label: "scikit-learn", group: "ml" },
  { id: "xgboost", label: "XGBoost", group: "ml" },
  { id: "pandas", label: "Pandas", group: "ml" },
  { id: "anomalib", label: "Anomalib", group: "ml" },
  { id: "fastapi", label: "FastAPI", group: "infra" },
  { id: "docker", label: "Docker", group: "infra" },
  { id: "mlflow", label: "MLflow", group: "infra" },
  { id: "cicd", label: "GitHub Actions / Jenkins", group: "infra" },
  { id: "grafana", label: "Grafana", group: "infra" },
  { id: "postgres", label: "PostgreSQL", group: "infra" },
  { id: "websocket", label: "WebSocket", group: "web" },
  { id: "reactjs", label: "React", group: "web" },
  { id: "vscode", label: "VS Code Ext.", group: "web" },
];

export const skillEdges: SkillEdge[] = [
  { source: "python", target: "langgraph" },
  { source: "python", target: "langchain" },
  { source: "python", target: "pytorch" },
  { source: "python", target: "sklearn" },
  { source: "python", target: "pandas" },
  { source: "python", target: "fastapi" },
  { source: "python", target: "mlflow" },
  { source: "langgraph", target: "react-agents" },
  { source: "langchain", target: "mcp" },
  { source: "langchain", target: "rag" },
  { source: "react-agents", target: "mcp" },
  { source: "react-agents", target: "llms" },
  { source: "llms", target: "ollama" },
  { source: "llms", target: "eval" },
  { source: "langgraph", target: "langsmith" },
  { source: "eval", target: "langsmith" },
  { source: "rag", target: "chromadb" },
  { source: "rag", target: "eval" },
  { source: "pytorch", target: "anomalib" },
  { source: "sklearn", target: "xgboost" },
  { source: "pandas", target: "sklearn" },
  { source: "sql", target: "postgres" },
  { source: "fastapi", target: "postgres" },
  { source: "docker", target: "fastapi" },
  { source: "docker", target: "cicd" },
  { source: "mlflow", target: "grafana" },
  { source: "mlflow", target: "docker" },
  { source: "mcp", target: "websocket" },
  { source: "websocket", target: "vscode" },
  { source: "typescript", target: "reactjs" },
  { source: "typescript", target: "vscode" },
  { source: "fastapi", target: "websocket" },
];
