const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const themes = [
    "Énergie nucléaire",
    "Cosmos et origines de l’univers",
    "Exploration et technologies spatiales",
    "Physique fondamentale et matière",
    "Terre, climat, environnement",
    "Vie, biologie, santé",
    "Technologie et société",
    "Histoire des sciences et exploration"
];

const formations = [
    {
        "slug": "energie-nucleaire-civile",
        "phare": true,
        "visible": true,
        "titre": "Énergie nucléaire civile : de la physique des réacteurs aux enjeux stratégiques",
        "theme": "Énergie nucléaire",
        "duree": "2 jours (15 h) + conférence publique de 2 h",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Étudiants en ingénierie, enseignants-chercheurs, cadres de la politique énergétique, planificateurs stratégiques, professionnels de l’industrie",
        "publicCourt": "Ingénieurs, décideurs, enseignants-chercheurs",
        "tarif": "Sur devis",
        "niveau": "Intensif",
        "resume": "De la fission à l’échelle atomique jusqu’au mix électrique national : un cadre d’ingénierie unique pour analyser un réacteur, son combustible et sa place dans le système énergétique....",
        "objectifs": [
            "Expliquer les mécanismes de la fission et les modèles nucléaires, et calculer les sections efficaces dépendantes de l’énergie.",
            "Analyser la cinétique d’un réacteur sur trois échelles de temps (secondes, heures et jours, mois et années).",
            "Évaluer le comportement thermohydraulique d’un réacteur à eau sous pression et quantifier les contraintes sur le combustible et les structures.",
            "Quantifier la dynamique du cycle du combustible, le taux d’épuisement et la gestion de la radiotoxicité.",
            "Comparer les architectures de réacteurs : REP, REB, neutrons rapides sodium et plomb, CANDU, filière thorium.",
            "Situer la production nucléaire dans un mix électrique national et mesurer ses implications pour la chaîne d’approvisionnement."
        ],
        "modules": [
            {
                "h": "2 h",
                "t": "Conférence publique : l’énergie nucléaire civile au XXIe siècle",
                "o": "Sensibiliser aux principes et aux grands enjeux, ouvert à tous.",
                "p": [
                    "Historique et principes de la puissance nucléaire",
                    "Densité énergétique du noyau face aux réactifs chimiques",
                    "Place du nucléaire dans la décarbonation du mix électrique",
                    "Défis d’ingénierie et souveraineté industrielle"
                ],
                "jour": "Ouverture"
            },
            {
                "h": "3 h",
                "t": "Module 1 · Physique nucléaire et physique des neutrons",
                "o": "Caractériser la structure du noyau et modéliser les interactions neutrons-matière.",
                "p": [
                    "Goutte liquide, énergie de liaison, formule de Weizsäcker, barrière de fission",
                    "Sections efficaces : domaines rapide, de résonance et thermique",
                    "Modération : perte d’énergie par collision, pouvoir ralentisseur (H, D, C, U238)",
                    "Facteur de multiplication k-eff, formules à 4 et 6 facteurs"
                ],
                "jour": "Jour 1"
            },
            {
                "h": "4 h 30",
                "t": "Module 2 · Dynamique du cœur, cinétique et pilotage",
                "o": "Calculer les transitoires de puissance sur les trois échelles de temps.",
                "p": [
                    "Secondes : neutrons retardés (β ≈ 0,7 %), temps de génération, réactivité en dollars, seuil critique prompt",
                    "Heures et jours : chaîne iode 135 → xénon 135, pic xénon après arrêt, suivi de charge, oscillations spatiales",
                    "Mois et années : coefficients modérateur et Doppler, bore soluble et barres de commande"
                ],
                "jour": "Jour 1"
            },
            {
                "h": "2 h 30",
                "t": "Module 3 · Thermohydraulique et contraintes mécaniques",
                "o": "Évaluer les transferts de chaleur d’un REP et quantifier les contraintes sur les structures.",
                "p": [
                    "Profil de température dans la pastille UO₂ et la gaine en Zircaloy",
                    "Dilatation, fluage sous flux, fatigue thermique",
                    "Circuit primaire à 155 bar, générateurs de vapeur",
                    "Crise d’ébullition (DNB) et marges de sécurité"
                ],
                "jour": "Jour 2"
            },
            {
                "h": "2 h",
                "t": "Module 4 · Combustible, cycle long terme et radiotoxicité",
                "o": "Quantifier la transformation de la matière nucléaire et évaluer les options de gestion.",
                "p": [
                    "Consommation de l’U235, capture fertile de l’U238, isotopes du plutonium",
                    "Taux d’épuisement en MWj/t, produits de fission et poisons",
                    "Radiotoxicité, stockage géologique, retraitement et recyclage"
                ],
                "jour": "Jour 2"
            },
            {
                "h": "1 h 30",
                "t": "Module 5 · Architectures de réacteurs et cycles avancés",
                "o": "Comparer les choix de conception et évaluer les cycles alternatifs.",
                "p": [
                    "REP et REB, eau lourde et CANDU",
                    "Neutrons rapides : sodium, plomb, surgénération",
                    "Cycle du thorium et sels fondus"
                ],
                "jour": "Jour 2"
            },
            {
                "h": "1 h 30",
                "t": "Module 6 · Système électrique, chaîne d’approvisionnement et stratégie",
                "o": "Analyser l’intégration au réseau et les contraintes industrielles nationales.",
                "p": [
                    "Souplesse d’exploitation, suivi de charge, complémentarité avec les renouvelables",
                    "LCOE, LCOH, emprise au sol, intensité matérielle, empreinte carbone",
                    "Supply chain, compétences critiques, souveraineté industrielle"
                ],
                "jour": "Jour 2"
            }
        ],
        "experiences": [
            {
                "titre": "Faites Varier le coeur du réacteur",
                "sousTitre": "Evolution de la puissance, échelle logarythmique",
                "html": "<div x-data=\"({\r\n  rho: 0.3,\r\n  get r() { return Number(this.rho); },\r\n  get w() {\r\n    const r = this.r;\r\n    const f = (w) => 0.01538 * w + w / (w + 0.08) - r;\r\n    let a = -0.0799, b = 2000;\r\n    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; f(m) > 0 ? (b = m) : (a = m); }\r\n    return (a + b) / 2;\r\n  },\r\n  get path() {\r\n    const w = this.w; let d = '';\r\n    for (let i = 0; i <= 80; i++) {\r\n      const t = i * 0.25, l = Math.max(-2, Math.min(4, (w * t) / Math.LN10));\r\n      d += (i ? 'L' : 'M') + (i * 4) + ' ' + (160 - ((l + 2) / 6) * 160).toFixed(1);\r\n    }\r\n    return d;\r\n  },\r\n  get msg() {\r\n    const r = this.r, T = Math.abs(1 / this.w);\r\n    if (r >= 1) return 'Critique prompt : les neutrons retardés ne comptent plus, la puissance explose en quelques millisecondes.';\r\n    if (Math.abs(r) < 0.005) return 'Critique : la puissance reste stable.';\r\n    if (r < 0) return 'Sous-critique : la puissance décroît, freinée par les neutrons retardés.';\r\n    return 'Surcritique, mais pilotable : période de ' + (T > 100 ? 'plus de 100' : T.toFixed(1)) + ' s grâce aux neutrons retardés (β ≈ 0,7 %).';\r\n  },\r\n})\" class=\"rounded-2xl bg-ink text-paper p-5 md:p-6 shadow-xl\">\r\n  <p class=\"font-display font-bold text-lg\">Faites varier la réactivité du cœur</p>\r\n  <p class=\"text-sm text-paper/70 mt-1\">Évolution de la puissance, échelle logarithmique, sur 20 secondes.</p>\r\n  <svg viewBox=\"0 0 320 160\" class=\"mt-4 w-full\" role=\"img\" :aria-label=\"'Puissance du réacteur pour une réactivité de ' + r.toFixed(2) + ' dollar'\">\r\n    <line x1=\"0\" x2=\"320\" y1=\"0\" y2=\"0\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"40\" y2=\"40\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"80\" y2=\"80\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"120\" y2=\"120\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"160\" y2=\"160\" stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <path :d=\"path\" fill=\"none\" :stroke=\"r >= 1 ? '#FF8A4C' : '#5CC8FF'\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\r\n  </svg>\r\n  <div class=\"flex justify-between text-xs text-paper/60 mt-1\"><span>0 s</span><span>10 s</span><span>20 s</span></div>\r\n  <label class=\"block mt-5 text-sm font-semibold\">Réactivité : <span x-text=\"(r>0?'+':'') + r.toFixed(2)\"></span> $\r\n    <input type=\"range\" min=\"-1\" max=\"1.1\" step=\"0.01\" x-model.number=\"rho\" class=\"mt-2 w-full accent-[#5CC8FF]\">\r\n  </label>\r\n  <p class=\"mt-3 text-sm min-h-[3.5rem]\" :class=\"r >= 1 ? 'text-[#FF8A4C] font-semibold' : 'text-paper/85'\" x-text=\"msg\"></p>\r\n</div>"
            },
            {
                "titre": "Faites Varier le coeur du réacteur",
                "sousTitre": "Modèle de cinétique neutronique à un groupe de neutrons retardés (équations de cinétique ponctuelle)",
                "html": "<div x-data=\"({\r\n  rho: 0.3,\r\n\r\n  // Paramètres physiques\r\n  Lambda: 1e-4,\r\n  beta: 0.007,\r\n  lambda: 1 / 13,\r\n\r\n  get r() {\r\n    return Number(this.rho);\r\n  },\r\n\r\n  // Réactivité absolue\r\n  get rhoAbs() {\r\n    return this.r * this.beta;\r\n  },\r\n\r\n  // Facteur de prompt jump\r\n  get jump() {\r\n    return this.beta / (this.beta - this.rhoAbs);\r\n  },\r\n\r\n  // Racine lente de l'équation d'inhour\r\n  get alpha() {\r\n    const rho = this.rhoAbs;\r\n    const L = this.Lambda;\r\n    const b = this.beta;\r\n    const lambda = this.lambda;\r\n\r\n    const B = L * lambda + b - rho;\r\n    const D = B * B + 4 * L * rho * lambda;\r\n\r\n    return (2 * rho * lambda) / (B + Math.sqrt(D));\r\n  },\r\n\r\n  // Période asymptotique\r\n  get period() {\r\n    return this.alpha === 0\r\n      ? Infinity\r\n      : 1 / Math.abs(this.alpha);\r\n  },\r\n\r\n  // Puissance normalisée après le prompt jump\r\n  power(t) {\r\n    return this.jump * Math.exp(this.alpha * t);\r\n  },\r\n\r\n  // Conversion logarithmique en coordonnées SVG\r\n  y(value) {\r\n    const log = Math.max(-2, Math.min(4, Math.log10(value)));\r\n    return 160 - ((log + 2) / 6) * 160;\r\n  },\r\n\r\n  // Tracé : puissance initiale, saut, puis exponentielle\r\n  get path() {\r\n    let d = `M 0 ${this.y(1).toFixed(2)}`;\r\n    d += ` L 0 ${this.y(this.jump).toFixed(2)}`;\r\n\r\n    for (let i = 1; i <= 80; i++) {\r\n      const t = i * 0.25;\r\n      const x = i * 4;\r\n      const p = this.power(t);\r\n\r\n      d += ` L ${x} ${this.y(p).toFixed(2)}`;\r\n    }\r\n\r\n    return d;\r\n  },\r\n\r\n  get msg() {\r\n    const r = this.r;\r\n    const J = this.jump;\r\n    const a = this.alpha;\r\n    const T = this.period;\r\n\r\n    const jumpText = 'Prompt jump : puissance multipliée par ' +\r\n      J.toFixed(2) + '. ';\r\n\r\n    if (Math.abs(r) < 0.0001) {\r\n      return 'Réacteur critique : aucun saut de puissance. ' +\r\n        'La puissance reste constante.';\r\n    }\r\n\r\n    if (r < 0) {\r\n      return jumpText +\r\n        'Réacteur sous-critique : décroissance exponentielle, ' +\r\n        'période asymptotique de ' + T.toFixed(2) + ' s.';\r\n    }\r\n\r\n    return jumpText +\r\n      'Réacteur surcritique retardé : croissance exponentielle ' +\r\n      'à long terme. Période asymptotique : ' +\r\n      (T > 1000 ? 'plus de 1000' : T.toFixed(2)) + ' s.';\r\n  }\r\n})\"\r\nclass=\"rounded-2xl bg-ink text-paper p-5 md:p-6 shadow-xl\">\r\n\r\n  <p class=\"font-display font-bold text-lg\">\r\n    Faites varier la réactivité du cœur\r\n  </p>\r\n\r\n  <p class=\"text-sm text-paper/70 mt-1\">\r\n    Prompt jump et évolution exponentielle de la puissance.\r\n    Échelle logarithmique – 20 secondes.\r\n  </p>\r\n\r\n  <svg viewBox=\"0 0 320 160\"\r\n       class=\"mt-4 w-full\"\r\n       role=\"img\"\r\n       :aria-label=\"'Puissance du réacteur pour une réactivité de ' + r.toFixed(2) + ' dollar'\">\r\n\r\n    <line x1=\"0\" x2=\"320\" y1=\"0\" y2=\"0\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"40\" y2=\"40\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"80\" y2=\"80\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"120\" y2=\"120\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"160\" y2=\"160\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n\r\n    <!-- Niveau de puissance initiale -->\r\n    <line x1=\"0\" x2=\"320\"\r\n          :y1=\"y(1)\" :y2=\"y(1)\"\r\n          stroke=\"#ffffff\" stroke-dasharray=\"3 4\"\r\n          stroke-opacity=\".45\"/>\r\n\r\n    <!-- Courbe de puissance -->\r\n    <path :d=\"path\"\r\n          fill=\"none\"\r\n          :stroke=\"r >= 1 ? '#FF8A4C' : '#5CC8FF'\"\r\n          stroke-width=\"3\"\r\n          stroke-linejoin=\"round\"/>\r\n\r\n    <!-- Repère du prompt jump -->\r\n    <circle cx=\"0\" :cy=\"y(jump)\" r=\"4\"\r\n            fill=\"#FFB45C\"/>\r\n\r\n  </svg>\r\n\r\n  <div class=\"flex justify-between text-xs text-paper/60 mt-1\">\r\n    <span>0 s</span>\r\n    <span>10 s</span>\r\n    <span>20 s</span>\r\n  </div>\r\n\r\n  <label class=\"block mt-5 text-sm font-semibold\">\r\n    Réactivité :\r\n    <span x-text=\"(r > 0 ? '+' : '') + r.toFixed(2)\"></span> $\r\n\r\n    <input type=\"range\"\r\n           min=\"-1\"\r\n           max=\"0.95\"\r\n           step=\"0.01\"\r\n           x-model.number=\"rho\"\r\n           class=\"mt-2 w-full accent-[#5CC8FF]\">\r\n  </label>\r\n\r\n  <div class=\"grid grid-cols-2 gap-3 mt-4 text-sm\">\r\n\r\n    <div class=\"rounded-lg bg-white/10 p-3\">\r\n      <p class=\"text-paper/60 text-xs\">Prompt jump</p>\r\n      <p class=\"font-bold text-lg\"\r\n         x-text=\"jump.toFixed(3) + ' ×'\"></p>\r\n    </div>\r\n\r\n    <div class=\"rounded-lg bg-white/10 p-3\">\r\n      <p class=\"text-paper/60 text-xs\">Période asymptotique</p>\r\n      <p class=\"font-bold text-lg\"\r\n         x-text=\"period === Infinity ? '∞' : period.toFixed(2) + ' s'\"></p>\r\n    </div>\r\n\r\n  </div>\r\n\r\n  <p class=\"mt-4 text-sm min-h-[3.5rem]\"\r\n     :class=\"r < 0 ? 'text-[#5CC8FF]' : 'text-[#FFB45C]'\"\r\n     x-text=\"msg\">\r\n  </p>\r\n\r\n</div>\r\n"
            }
        ],
        "prerequis": [
            "Aucun pour la conférence publique.",
            "Pour le stage : bases de physique et de mathématiques niveau licence scientifique ou école d’ingénieurs. Les modules 4 à 6 restent accessibles aux profils non spécialistes."
        ],
        "modalites": [
            "Cours interactifs appuyés par des modèles physiques",
            "Études de cas : bilans neutroniques, transitoires xénon, bilans thermiques",
            "Simulations de la cinétique du cœur et des rétroactions",
            "Débats guidés sur le mix électrique et les filières",
            "Évaluation formative : quiz quotidiens et étude de cas de synthèse (1 h)"
        ],
        "ressources": "Support de cours complet, guide de référence rapide des formules clés, sélection bibliographique (MIT OpenCourseWare, AIEA, AEN)."
    },
    {
        "slug": "le-big-bang-et-le-fond-diffus-cosmologique",
        "visible": true,
        "titre": "Le Big Bang et le fond diffus cosmologique",
        "theme": "Cosmos et origines de l’univers",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "resume": "De la découverte du fond diffus cosmologique par Penzias et Wilson aux anisotropies mesurées par COBE, WMAP et Planck : comprendre ce que le rayonnement fossile nous apprend sur l’origine et l’évolution de l’Univers.",
        "objectifs": [
            "Histoire de la découverte",
            "Analyse et découvertes"
        ],
        "contenu": [
            [
                "Les parasites sur les antennes Bell",
                "L’hypothèse du Big Bang et comment elle conduit au fond diffus"
            ],
            [
                "Le mouvement de la Terre mesuré par effet Doppler",
                "Un rayonnement très uniforme, avec des variations de 0,01 %",
                "Vérifier les modèles cosmologiques grâce aux écarts"
            ]
        ]
    },
    {
        "slug": "distances-dans-l-univers-et-echelles-spatiales",
        "titre": "Distances dans l’univers et échelles spatiales",
        "theme": "Cosmos et origines de l’univers",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Prendre conscience des immenses distances",
            "L’aventure humaine de la mesure"
        ],
        "contenu": [
            [
                "Système solaire, étoiles, galaxies, univers visible",
                "Nombres et temps de parcours de la lumière"
            ],
            [
                "Ératosthène et les Grecs",
                "Copernic et Galilée",
                "Uranus et Neptune : Le Verrier et Herschel",
                "Télescopes spatiaux"
            ]
        ]
    },
    {
        "slug": "les-galaxies-et-leur-formation",
        "titre": "Les galaxies et leur formation",
        "theme": "Cosmos et origines de l’univers",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": []
    },
    {
        "slug": "systeme-solaire-exoplanetes",
        "titre": "Système solaire, exoplanètes",
        "theme": "Cosmos et origines de l’univers",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Des planètes hyper diversifiées",
            "Des mondes dangereux"
        ],
        "contenu": [
            [
                "Telluriques et gazeuses",
                "Ceinture d’astéroïdes, limite de Roche"
            ],
            [
                "Orages de Jupiter visibles depuis la Terre",
                "Anneaux de Saturne",
                "Froid extrême, chaleur extrême, volcanisme"
            ]
        ]
    },
    {
        "slug": "les-grbs-et-rayonnements-cosmiques",
        "titre": "Les GRBs et rayonnements cosmiques",
        "theme": "Cosmos et origines de l’univers",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Bombardés de rayons dangereux",
            "Les deux extrêmes"
        ],
        "contenu": [
            [
                "Rayons cosmiques et rayons solaires",
                "Sources : éruptions solaires, supernovas, sursauts gamma"
            ],
            [
                "Les satellites Vela de surveillance nucléaire",
                "L’énergie d’un sursaut gamma"
            ]
        ]
    },
    {
        "slug": "la-relativite-et-la-structure-de-l-espace-temps",
        "titre": "La relativité et la structure de l’espace-temps",
        "theme": "Cosmos et origines de l’univers",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-missions-spatiales-marquantes",
        "titre": "Les missions spatiales marquantes",
        "theme": "Exploration et technologies spatiales",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "La diversité des missions"
        ],
        "contenu": [
            [
                "Exploration de la guerre froide",
                "Télescopes spatiaux, missions habitées"
            ]
        ]
    },
    {
        "slug": "les-fusees-et-la-conquete-de-l-espace",
        "titre": "Les fusées et la conquête de l’espace",
        "theme": "Exploration et technologies spatiales",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "fusees-et-trajectoires",
        "titre": "Fusées et trajectoires",
        "theme": "Exploration et technologies spatiales",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Comment voler sans atmosphère ?",
            "La diversité des moteurs"
        ],
        "contenu": [
            [
                "Ni poussée d’Archimède ni portance",
                "Action-réaction, tuyère de Laval"
            ],
            [
                "Moteurs solides et poussée constante",
                "Moteurs liquides : pompes et chambre de combustion",
                "Ordres de grandeur : F1 et Vulcain"
            ]
        ]
    },
    {
        "slug": "l-atome-et-la-mecanique-quantique",
        "titre": "L’atome et la mécanique quantique",
        "theme": "Physique fondamentale et matière",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-grandes-experiences-de-la-physique-lhc-double-fente",
        "titre": "Les grandes expériences de la physique (LHC, double fente…)",
        "theme": "Physique fondamentale et matière",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-metaux-et-materiaux-du-quotidien",
        "titre": "Les métaux et matériaux du quotidien",
        "theme": "Physique fondamentale et matière",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "La diversité des métaux",
            "Les plus utiles"
        ],
        "contenu": [
            [
                "Densités, réactivité chimique",
                "Propriétés mécaniques et thermiques"
            ],
            [
                "Plomb, fer, titane, nickel, cuivre",
                "Or, uranium, lithium"
            ]
        ]
    },
    {
        "slug": "l-electricite-des-bases-a-l-energie-moderne",
        "titre": "L’électricité : des bases à l’énergie moderne",
        "theme": "Physique fondamentale et matière",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "la-lumiere-et-son-role-en-physique",
        "titre": "La lumière et son rôle en physique",
        "theme": "Physique fondamentale et matière",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Des ondes radio aux gammas",
            "Phénomènes"
        ],
        "contenu": [
            [
                "La vitesse de la lumière mesurée par les éclipses des satellites de Jupiter",
                "La lente découverte du spectre"
            ],
            [
                "Polarisation, photosynthèse, bioluminescence",
                "Corps noir, caméra thermique, spectroscopie"
            ]
        ]
    },
    {
        "slug": "la-formation-de-la-terre-et-du-systeme-solaire",
        "titre": "La formation de la Terre et du système solaire",
        "theme": "Terre, climat, environnement",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-volcans-et-la-dynamique-terrestre",
        "titre": "Les volcans et la dynamique terrestre",
        "theme": "Terre, climat, environnement",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Cause du volcanisme",
            "Les plus gros"
        ],
        "contenu": [
            [
                "Une planète qui n’a pas fini de refroidir",
                "Convection du manteau, fusion partielle en subduction"
            ],
            [
                "Trapps du Deccan et de Sibérie",
                "Toba, Tambora, Krakatoa",
                "La recherche du Samalas en 1256-1258"
            ]
        ]
    },
    {
        "slug": "la-meteorologie-et-les-phenomenes-climatiques-extremes",
        "titre": "La météorologie et les phénomènes climatiques extrêmes",
        "theme": "Terre, climat, environnement",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Cause des mouvements d’air",
            "Rôle de la vapeur d’eau"
        ],
        "contenu": [
            [
                "Courants marins et jet stream",
                "Cellules de convection"
            ],
            [
                "Gradient thermique vertical",
                "Orages, cyclones, tornades"
            ]
        ]
    },
    {
        "slug": "la-paleoclimatologie-comprendre-le-climat-passe",
        "titre": "La paléoclimatologie : comprendre le climat passé",
        "theme": "Terre, climat, environnement",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [
            "Les variations du climat en 4 milliards d’années",
            "Retrouver la trace des climats anciens"
        ],
        "contenu": [
            [
                "CO₂ et hydrogène, arrivée de l’oxygène",
                "Cycles de glaciation de 50 à 100 millénaires"
            ],
            [
                "Carottages de glace, cernes d’arbres, coraux, sédiments",
                "Isotopes O18 et deutérium comme thermomètres"
            ]
        ]
    },
    {
        "slug": "l-oceanographie-et-l-impact-des-oceans-sur-le-climat",
        "titre": "L’océanographie et l’impact des océans sur le climat",
        "theme": "Terre, climat, environnement",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-cycle-du-carbone-et-changement-climatique",
        "titre": "Le cycle du carbone et changement climatique",
        "theme": "Terre, climat, environnement",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "l-adn-et-la-revolution-genetique",
        "titre": "L’ADN et la révolution génétique",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-systeme-immunitaire",
        "titre": "Le système immunitaire",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-origines-et-l-evolution-de-la-vie-sur-terre",
        "titre": "Les origines et l’évolution de la vie sur Terre",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "la-nutrition-la-digestion-et-le-microbiote",
        "titre": "La nutrition, la digestion et le microbiote",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-plantes-et-la-photosynthese",
        "titre": "Les plantes et la photosynthèse",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-virus-et-les-pandemies-grippe-covid-19",
        "titre": "Les virus et les pandémies (grippe, COVID-19…)",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-cerveau-humain-neurones-maladies-et-conscience",
        "titre": "Le cerveau humain, neurones, maladies et conscience",
        "theme": "Vie, biologie, santé",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-moteur-thermique-et-la-revolution-industrielle",
        "titre": "Le moteur thermique et la révolution industrielle",
        "theme": "Technologie et société",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-moteur-electrique-et-l-energie-renouvelable",
        "titre": "Le moteur électrique et l’énergie renouvelable",
        "theme": "Technologie et société",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-gps-satellites-et-communications",
        "titre": "Le GPS, satellites et communications",
        "theme": "Technologie et société",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "internet-telephonie-et-transformation-numerique",
        "titre": "Internet, téléphonie et transformation numérique",
        "theme": "Technologie et société",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "le-four-a-micro-ondes",
        "titre": "Le four à micro-ondes",
        "theme": "Technologie et société",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "materiaux-composites",
        "titre": "Matériaux composites",
        "theme": "Technologie et société",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-explorateurs-magellan-shackleton",
        "titre": "Les explorateurs (Magellan, Shackleton…)",
        "theme": "Histoire des sciences et exploration",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    },
    {
        "slug": "les-anciens-navigateurs-chine-polynesie-vikings",
        "visible": true,
        "titre": "Les anciens navigateurs (Chine, Polynésie, Vikings…)",
        "theme": "Histoire des sciences et exploration",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "experiences": [
            {
                "titre": "Sólarsteinn : le Soleil à travers un cristal",
                "sousTitre": "Faites pivoter le spath d'Islande jusqu'à l'équilibre des deux taches et découvrez d'où vient la lumière.",
                "html": "<div x-data=\"({\r\n  th: 20, al: 65, gam: 90, k: 0.8,\r\n  reveal: false, defi: false, done: false, rounds: 0, total: 0, last: 0,\r\n  // --- physique ---\r\n  get p() { const g = this.gam * Math.PI / 180; return this.k * Math.sin(g) ** 2 / (1 + Math.cos(g) ** 2); },\r\n  get s() { return Math.sin(2 * (this.th - this.al) * Math.PI / 180); },\r\n  get i1() { return 0.5 * (1 - this.p * this.s); },\r\n  get i2() { return 0.5 * (1 + this.p * this.s); },\r\n  get diff() { return Math.abs(this.i1 - this.i2); },\r\n  get balanced() { return this.p > 0.1 && this.diff < 0.02; },\r\n  // --- géométrie du cristal (rhombe ≈ 77°, extrudé de 10 px) ---\r\n  R(x, y) { const t = this.th * Math.PI / 180, c = Math.cos(t), n = Math.sin(t); return [160 + x * c - y * n, 92 + x * n + y * c]; },\r\n  get V() { return [[-48, 0], [0, -38], [48, 0], [0, 38]].map(v => this.R(v[0], v[1])); },\r\n  poly(a) { return a.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '); },\r\n  get top() { return this.poly(this.V); },\r\n  get bot() { return this.poly(this.V.map(q => [q[0], q[1] + 10])); },\r\n  side(i) { const a = this.V[i], b = this.V[(i + 1) % 4]; return this.poly([a, b, [b[0], b[1] + 10], [a[0], a[1] + 10]]); },\r\n  shade(i) { const a = this.V[i], b = this.V[(i + 1) % 4], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return 0.5 + 0.5 * ((dy / l) * -0.6 + (-dx / l) * -0.8); },\r\n  // --- position des deux images (elles tournent avec le cristal) ---\r\n  get ux() { return Math.cos(this.th * Math.PI / 180) * 13; },\r\n  get uy() { return Math.sin(this.th * Math.PI / 180) * 13; },\r\n  // --- soleil ---\r\n  get sx() { return Math.cos(this.al * Math.PI / 180) * 70; },\r\n  get sy() { return Math.sin(this.al * Math.PI / 180) * 70; },\r\n  get showSun() { return this.defi ? this.done : this.reveal; },\r\n  // --- défi ---\r\n  get err() { const d = (((this.th - this.al) % 90) + 90) % 90; return Math.min(d, 90 - d); },\r\n  get grade() {\r\n    const e = this.err;\r\n    if (e < 2) return '★★★ Précision de navigateur viking';\r\n    if (e < 5) return '★★ Bon cap';\r\n    if (e < 10) return '★ Acceptable';\r\n    return 'Hors cap : vous auriez manqué l’Islande';\r\n  },\r\n  get sky() { return this.k >= 0.7 ? 'ciel clair' : this.k >= 0.4 ? 'ciel voilé' : 'brume épaisse'; },\r\n  newRound() {\r\n    this.al = Math.floor(Math.random() * 180);\r\n    this.th = Math.floor(Math.random() * 180);\r\n    this.gam = 50 + Math.floor(Math.random() * 80);\r\n    this.k = [0.8, 0.45, 0.3][Math.floor(Math.random() * 3)];\r\n    this.done = false; this.reveal = false;\r\n  },\r\n  validate() {\r\n    if (this.done) return;\r\n    this.done = true; this.rounds++;\r\n    this.last = Math.max(0, Math.round(100 - this.err * 10));\r\n    this.total += this.last;\r\n  },\r\n  setMode(m) {\r\n    this.defi = m; this.rounds = 0; this.total = 0; this.last = 0;\r\n    if (m) { this.newRound(); }\r\n    else { this.th = 20; this.al = 65; this.gam = 90; this.k = 0.8; this.done = false; this.reveal = false; }\r\n  },\r\n  get msg() {\r\n    if (this.defi) {\r\n      if (!this.done) return 'Le Soleil est caché. Tournez le cristal jusqu’à ce que les deux taches vous paraissent identiques, puis validez.';\r\n      return this.grade + ' — erreur de ' + this.err.toFixed(1) + '° (+' + this.last + ' points).';\r\n    }\r\n    if (this.p < 0.1) return 'Lumière presque non polarisée : les deux taches restent identiques, la pierre ne sert à rien ici (trop près du Soleil, ou brume épaisse).';\r\n    if (this.balanced) return 'Équilibre ! Les deux taches sont égales : l’axe du cristal est aligné avec la direction du Soleil (à 90° près).';\r\n    return 'Taches inégales (écart ' + (this.diff * 100).toFixed(0) + ' %) : continuez de tourner le cristal.';\r\n  },\r\n})\" class=\"rounded-2xl bg-ink text-paper p-5 md:p-6 shadow-xl\">\r\n\r\n  <div class=\"flex items-start justify-between gap-3\">\r\n    <div>\r\n      <p class=\"font-display font-bold text-lg\">Retrouvez le Soleil avec une calcite</p>\r\n      <p class=\"text-sm text-paper/70 mt-1\">Tournez le cristal jusqu’à ce que les deux images aient la même intensité.</p>\r\n    </div>\r\n    <div class=\"flex shrink-0 gap-1 text-xs font-semibold\">\r\n      <button type=\"button\" @click=\"setMode(false)\" :class=\"!defi ? 'bg-[#5CC8FF] text-ink' : 'bg-paper/10'\" class=\"rounded-full px-3 py-1\">Libre</button>\r\n      <button type=\"button\" @click=\"setMode(true)\" :class=\"defi ? 'bg-[#FF8A4C] text-ink' : 'bg-paper/10'\" class=\"rounded-full px-3 py-1\">Défi</button>\r\n    </div>\r\n  </div>\r\n\r\n  <svg viewBox=\"0 0 320 200\" class=\"mt-4 w-full\" role=\"img\"\r\n       :aria-label=\"'Cristal de calcite tourné de ' + th + ' degrés, vu en fausse couleur, avec deux images lumineuses'\">\r\n    <defs>\r\n      <radialGradient id=\"cal-sky\"><stop offset=\"0\" stop-color=\"#25406b\"/><stop offset=\"1\" stop-color=\"#0b1426\"/></radialGradient>\r\n      <radialGradient id=\"cal-g1\"><stop offset=\"0\" stop-color=\"#5CC8FF\" stop-opacity=\"1\"/><stop offset=\".55\" stop-color=\"#5CC8FF\" stop-opacity=\".45\"/><stop offset=\"1\" stop-color=\"#5CC8FF\" stop-opacity=\"0\"/></radialGradient>\r\n      <radialGradient id=\"cal-g2\"><stop offset=\"0\" stop-color=\"#FF5CC8\" stop-opacity=\"1\"/><stop offset=\".55\" stop-color=\"#FF5CC8\" stop-opacity=\".45\"/><stop offset=\"1\" stop-color=\"#FF5CC8\" stop-opacity=\"0\"/></radialGradient>\r\n      <radialGradient id=\"cal-gw\"><stop offset=\"0\" stop-color=\"#FFF3C4\" stop-opacity=\"1\"/><stop offset=\".6\" stop-color=\"#FFE08A\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#FFE08A\" stop-opacity=\"0\"/></radialGradient>\r\n      <linearGradient id=\"cal-face\" gradientUnits=\"userSpaceOnUse\" x1=\"105\" y1=\"45\" x2=\"215\" y2=\"140\">\r\n        <stop offset=\"0\" stop-color=\"#D9F7FF\" stop-opacity=\".55\"/>\r\n        <stop offset=\".45\" stop-color=\"#5CC8FF\" stop-opacity=\".10\"/>\r\n        <stop offset=\"1\" stop-color=\"#8A6BFF\" stop-opacity=\".35\"/>\r\n      </linearGradient>\r\n      <clipPath id=\"cal-clip\"><polygon :points=\"top\"/></clipPath>\r\n      <mask id=\"cal-mask\"><rect width=\"320\" height=\"200\" fill=\"#fff\"/><polygon :points=\"top\" fill=\"#000\"/></mask>\r\n      <filter id=\"cal-blur\"><feGaussianBlur stdDeviation=\"1.8\"/></filter>\r\n    </defs>\r\n\r\n    <!-- ciel + axes -->\r\n    <circle cx=\"160\" cy=\"92\" r=\"82\" fill=\"url(#cal-sky)\" stroke=\"#ffffff\" stroke-opacity=\".15\"/>\r\n    <line x1=\"78\" x2=\"242\" y1=\"92\" y2=\"92\" stroke=\"#ffffff\" stroke-opacity=\".07\"/>\r\n    <line x1=\"160\" x2=\"160\" y1=\"10\" y2=\"174\" stroke=\"#ffffff\" stroke-opacity=\".07\"/>\r\n\r\n    <!-- soleil (caché en défi tant qu’on n’a pas validé) -->\r\n    <g x-show=\"showSun\">\r\n      <line :x1=\"160 - sx\" :y1=\"92 - sy\" :x2=\"160 + sx\" :y2=\"92 + sy\" stroke=\"#FF8A4C\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/>\r\n      <circle :cx=\"160 + sx\" :cy=\"92 + sy\" r=\"6\" fill=\"#FF8A4C\"/>\r\n    </g>\r\n\r\n    <!-- tache vue hors du cristal : une seule image -->\r\n    <circle cx=\"160\" cy=\"92\" r=\"19\" fill=\"url(#cal-gw)\" mask=\"url(#cal-mask)\"/>\r\n\r\n    <!-- corps du cristal -->\r\n    <polygon :points=\"bot\" fill=\"#2A8FB0\" fill-opacity=\".30\"/>\r\n    <polygon :points=\"side(0)\" fill=\"#4FC3E6\" :fill-opacity=\"0.15 + 0.45 * shade(0)\"/>\r\n    <polygon :points=\"side(1)\" fill=\"#4FC3E6\" :fill-opacity=\"0.15 + 0.45 * shade(1)\"/>\r\n    <polygon :points=\"side(2)\" fill=\"#4FC3E6\" :fill-opacity=\"0.15 + 0.45 * shade(2)\"/>\r\n    <polygon :points=\"side(3)\" fill=\"#4FC3E6\" :fill-opacity=\"0.15 + 0.45 * shade(3)\"/>\r\n    <template x-if=\"false\"><g></g></template>\r\n    <line :x1=\"V[0][0]\" :y1=\"V[0][1]\" :x2=\"V[0][0]\" :y2=\"V[0][1] + 10\" stroke=\"#D6F6FF\" stroke-opacity=\".35\"/>\r\n    <line :x1=\"V[1][0]\" :y1=\"V[1][1]\" :x2=\"V[1][0]\" :y2=\"V[1][1] + 10\" stroke=\"#D6F6FF\" stroke-opacity=\".35\"/>\r\n    <line :x1=\"V[2][0]\" :y1=\"V[2][1]\" :x2=\"V[2][0]\" :y2=\"V[2][1] + 10\" stroke=\"#D6F6FF\" stroke-opacity=\".35\"/>\r\n    <line :x1=\"V[3][0]\" :y1=\"V[3][1]\" :x2=\"V[3][0]\" :y2=\"V[3][1] + 10\" stroke=\"#D6F6FF\" stroke-opacity=\".35\"/>\r\n\r\n    <!-- face supérieure : on voit le ciel à travers, avec double image -->\r\n    <g clip-path=\"url(#cal-clip)\">\r\n      <rect x=\"60\" y=\"20\" width=\"200\" height=\"150\" fill=\"#0b1426\" fill-opacity=\".55\"/>\r\n      <!-- plans de clivage internes (tournent avec le cristal) -->\r\n      <g :transform=\"'rotate(' + th + ' 160 92)'\" fill=\"none\" stroke-linecap=\"round\">\r\n        <line x1=\"118\" y1=\"104\" x2=\"158\" y2=\"72\" stroke=\"#BFF3FF\" stroke-opacity=\".28\"/>\r\n        <line x1=\"128\" y1=\"114\" x2=\"170\" y2=\"82\" stroke=\"#FF9AE0\" stroke-opacity=\".22\"/>\r\n        <line x1=\"140\" y1=\"122\" x2=\"182\" y2=\"90\" stroke=\"#BFF3FF\" stroke-opacity=\".18\"/>\r\n        <line x1=\"150\" y1=\"60\" x2=\"196\" y2=\"96\" stroke=\"#9DB4FF\" stroke-opacity=\".20\"/>\r\n      </g>\r\n      <!-- les deux images, en fausse couleur : cyan = ordinaire, magenta = extraordinaire -->\r\n      <g style=\"mix-blend-mode:screen\">\r\n        <circle :cx=\"160 - ux\" :cy=\"92 - uy\" r=\"18\" fill=\"url(#cal-g1)\" :opacity=\"Math.min(1, i1 * 1.7)\"/>\r\n        <circle :cx=\"160 + ux\" :cy=\"92 + uy\" r=\"18\" fill=\"url(#cal-g2)\" :opacity=\"Math.min(1, i2 * 1.7)\"/>\r\n        <circle :cx=\"160 - ux\" :cy=\"92 - uy\" r=\"4\" fill=\"#fff\" :fill-opacity=\"i1 * .9\" filter=\"url(#cal-blur)\"/>\r\n        <circle :cx=\"160 + ux\" :cy=\"92 + uy\" r=\"4\" fill=\"#fff\" :fill-opacity=\"i2 * .9\" filter=\"url(#cal-blur)\"/>\r\n      </g>\r\n      <!-- reflets (lumière fixe, cristal mobile) -->\r\n      <rect x=\"60\" y=\"20\" width=\"200\" height=\"150\" fill=\"url(#cal-face)\"/>\r\n      <ellipse cx=\"141\" cy=\"74\" rx=\"15\" ry=\"4.5\" transform=\"rotate(-38 141 74)\" fill=\"#fff\" fill-opacity=\".45\" filter=\"url(#cal-blur)\"/>\r\n    </g>\r\n\r\n    <!-- arêtes + repère gravé -->\r\n    <polygon :points=\"top\" fill=\"none\" stroke=\"#D6F6FF\" stroke-opacity=\".85\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\r\n    <circle :cx=\"V[2][0]\" :cy=\"V[2][1]\" r=\"2.5\" fill=\"#5CC8FF\"/>\r\n\r\n    <!-- lectures -->\r\n    <g x-show=\"!defi || done\">\r\n      <text x=\"8\" y=\"195\" font-size=\"10\" fill=\"#5CC8FF\" x-text=\"'● image ordinaire ' + (i1 * 100).toFixed(0) + ' %'\"></text>\r\n      <text x=\"312\" y=\"195\" text-anchor=\"end\" font-size=\"10\" fill=\"#FF5CC8\" x-text=\"'image extraordinaire ' + (i2 * 100).toFixed(0) + ' % ●'\"></text>\r\n    </g>\r\n    <text x=\"160\" y=\"195\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#5CC8FF\" x-show=\"!defi && balanced\">= ÉGALES =</text>\r\n  </svg>\r\n\r\n  <label class=\"block mt-4 text-sm font-semibold\">Rotation du cristal : <span x-text=\"th\"></span>°\r\n    <input type=\"range\" min=\"0\" max=\"180\" step=\"1\" x-model.number=\"th\" :disabled=\"defi && done\" class=\"mt-2 w-full accent-[#5CC8FF]\">\r\n  </label>\r\n\r\n  <!-- mode libre -->\r\n  <div x-show=\"!defi\">\r\n    <label class=\"block mt-4 text-sm font-semibold\">Direction visée par rapport au Soleil : <span x-text=\"gam\"></span>°\r\n      <input type=\"range\" min=\"5\" max=\"150\" step=\"1\" x-model.number=\"gam\" class=\"mt-2 w-full accent-[#5CC8FF]\">\r\n    </label>\r\n    <label class=\"block mt-4 text-sm font-semibold\">Position réelle du Soleil : <span x-text=\"al\"></span>°\r\n      <input type=\"range\" min=\"0\" max=\"180\" step=\"1\" x-model.number=\"al\" class=\"mt-2 w-full accent-[#FF8A4C]\">\r\n    </label>\r\n    <div class=\"mt-4 flex flex-wrap gap-2 text-xs font-semibold\">\r\n      <button type=\"button\" @click=\"k = 0.8\" :class=\"k === 0.8 ? 'bg-[#5CC8FF] text-ink' : 'bg-paper/10'\" class=\"rounded-full px-3 py-1\">Ciel clair</button>\r\n      <button type=\"button\" @click=\"k = 0.4\" :class=\"k === 0.4 ? 'bg-[#5CC8FF] text-ink' : 'bg-paper/10'\" class=\"rounded-full px-3 py-1\">Ciel voilé</button>\r\n      <button type=\"button\" @click=\"k = 0.15\" :class=\"k === 0.15 ? 'bg-[#5CC8FF] text-ink' : 'bg-paper/10'\" class=\"rounded-full px-3 py-1\">Brume épaisse</button>\r\n      <button type=\"button\" @click=\"reveal = !reveal\" :class=\"reveal ? 'bg-[#FF8A4C] text-ink' : 'bg-paper/10'\" class=\"rounded-full px-3 py-1 ml-auto\" x-text=\"reveal ? 'Cacher le Soleil' : 'Révéler le Soleil'\"></button>\r\n    </div>\r\n    <p class=\"mt-3 text-xs text-paper/60\">Polarisation du ciel visé : <span x-text=\"(p * 100).toFixed(0)\"></span> %</p>\r\n  </div>\r\n\r\n  <!-- mode défi -->\r\n  <div x-show=\"defi\" class=\"mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold\">\r\n    <span class=\"rounded-full bg-paper/10 px-3 py-1\" x-text=\"'Conditions : ' + sky + ', visée à ' + gam + '° du Soleil'\"></span>\r\n    <span class=\"rounded-full bg-paper/10 px-3 py-1\" x-text=\"'Manches : ' + rounds + ' · Score : ' + total\"></span>\r\n    <button type=\"button\" x-show=\"!done\" @click=\"validate()\" class=\"rounded-full bg-[#FF8A4C] text-ink px-4 py-1 ml-auto\">Valider</button>\r\n    <button type=\"button\" x-show=\"done\" @click=\"newRound()\" class=\"rounded-full bg-[#5CC8FF] text-ink px-4 py-1 ml-auto\">Manche suivante</button>\r\n  </div>\r\n\r\n  <p class=\"mt-3 text-sm min-h-[3.5rem]\" :class=\"(defi && done && err < 5) || (!defi && balanced) ? 'text-[#5CC8FF] font-semibold' : 'text-paper/85'\" x-text=\"msg\"></p>\r\n</div>"
            }
        ]
    },
    {
        "slug": "les-grandes-expeditions-scientifiques-beagle-apollo",
        "titre": "Les grandes expéditions scientifiques (Beagle, Apollo…)",
        "theme": "Histoire des sciences et exploration",
        "duree": "1 h 30 à 3 h, modulable",
        "formats": [
            "Présentiel",
            "Distanciel"
        ],
        "public": "Grand public, jeunes, associations, établissements scolaires",
        "publicCourt": "Tous publics",
        "tarif": "Sur devis",
        "niveau": "Découverte",
        "objectifs": [],
        "contenu": []
    }
];

const phare = {
    "slug": "energie-nucleaire-civile",
    "phare": true,
    "visible": true,
    "titre": "Énergie nucléaire civile : de la physique des réacteurs aux enjeux stratégiques",
    "theme": "Énergie nucléaire",
    "duree": "2 jours (15 h) + conférence publique de 2 h",
    "formats": [
        "Présentiel",
        "Distanciel"
    ],
    "public": "Étudiants en ingénierie, enseignants-chercheurs, cadres de la politique énergétique, planificateurs stratégiques, professionnels de l’industrie",
    "publicCourt": "Ingénieurs, décideurs, enseignants-chercheurs",
    "tarif": "Sur devis",
    "niveau": "Intensif",
    "resume": "De la fission à l’échelle atomique jusqu’au mix électrique national : un cadre d’ingénierie unique pour analyser un réacteur, son combustible et sa place dans le système énergétique....",
    "objectifs": [
        "Expliquer les mécanismes de la fission et les modèles nucléaires, et calculer les sections efficaces dépendantes de l’énergie.",
        "Analyser la cinétique d’un réacteur sur trois échelles de temps (secondes, heures et jours, mois et années).",
        "Évaluer le comportement thermohydraulique d’un réacteur à eau sous pression et quantifier les contraintes sur le combustible et les structures.",
        "Quantifier la dynamique du cycle du combustible, le taux d’épuisement et la gestion de la radiotoxicité.",
        "Comparer les architectures de réacteurs : REP, REB, neutrons rapides sodium et plomb, CANDU, filière thorium.",
        "Situer la production nucléaire dans un mix électrique national et mesurer ses implications pour la chaîne d’approvisionnement."
    ],
    "modules": [
        {
            "h": "2 h",
            "t": "Conférence publique : l’énergie nucléaire civile au XXIe siècle",
            "o": "Sensibiliser aux principes et aux grands enjeux, ouvert à tous.",
            "p": [
                "Historique et principes de la puissance nucléaire",
                "Densité énergétique du noyau face aux réactifs chimiques",
                "Place du nucléaire dans la décarbonation du mix électrique",
                "Défis d’ingénierie et souveraineté industrielle"
            ],
            "jour": "Ouverture"
        },
        {
            "h": "3 h",
            "t": "Module 1 · Physique nucléaire et physique des neutrons",
            "o": "Caractériser la structure du noyau et modéliser les interactions neutrons-matière.",
            "p": [
                "Goutte liquide, énergie de liaison, formule de Weizsäcker, barrière de fission",
                "Sections efficaces : domaines rapide, de résonance et thermique",
                "Modération : perte d’énergie par collision, pouvoir ralentisseur (H, D, C, U238)",
                "Facteur de multiplication k-eff, formules à 4 et 6 facteurs"
            ],
            "jour": "Jour 1"
        },
        {
            "h": "4 h 30",
            "t": "Module 2 · Dynamique du cœur, cinétique et pilotage",
            "o": "Calculer les transitoires de puissance sur les trois échelles de temps.",
            "p": [
                "Secondes : neutrons retardés (β ≈ 0,7 %), temps de génération, réactivité en dollars, seuil critique prompt",
                "Heures et jours : chaîne iode 135 → xénon 135, pic xénon après arrêt, suivi de charge, oscillations spatiales",
                "Mois et années : coefficients modérateur et Doppler, bore soluble et barres de commande"
            ],
            "jour": "Jour 1"
        },
        {
            "h": "2 h 30",
            "t": "Module 3 · Thermohydraulique et contraintes mécaniques",
            "o": "Évaluer les transferts de chaleur d’un REP et quantifier les contraintes sur les structures.",
            "p": [
                "Profil de température dans la pastille UO₂ et la gaine en Zircaloy",
                "Dilatation, fluage sous flux, fatigue thermique",
                "Circuit primaire à 155 bar, générateurs de vapeur",
                "Crise d’ébullition (DNB) et marges de sécurité"
            ],
            "jour": "Jour 2"
        },
        {
            "h": "2 h",
            "t": "Module 4 · Combustible, cycle long terme et radiotoxicité",
            "o": "Quantifier la transformation de la matière nucléaire et évaluer les options de gestion.",
            "p": [
                "Consommation de l’U235, capture fertile de l’U238, isotopes du plutonium",
                "Taux d’épuisement en MWj/t, produits de fission et poisons",
                "Radiotoxicité, stockage géologique, retraitement et recyclage"
            ],
            "jour": "Jour 2"
        },
        {
            "h": "1 h 30",
            "t": "Module 5 · Architectures de réacteurs et cycles avancés",
            "o": "Comparer les choix de conception et évaluer les cycles alternatifs.",
            "p": [
                "REP et REB, eau lourde et CANDU",
                "Neutrons rapides : sodium, plomb, surgénération",
                "Cycle du thorium et sels fondus"
            ],
            "jour": "Jour 2"
        },
        {
            "h": "1 h 30",
            "t": "Module 6 · Système électrique, chaîne d’approvisionnement et stratégie",
            "o": "Analyser l’intégration au réseau et les contraintes industrielles nationales.",
            "p": [
                "Souplesse d’exploitation, suivi de charge, complémentarité avec les renouvelables",
                "LCOE, LCOH, emprise au sol, intensité matérielle, empreinte carbone",
                "Supply chain, compétences critiques, souveraineté industrielle"
            ],
            "jour": "Jour 2"
        }
    ],
    "experiences": [
        {
            "titre": "Faites Varier le coeur du réacteur",
            "sousTitre": "Evolution de la puissance, échelle logarythmique",
            "html": "<div x-data=\"({\r\n  rho: 0.3,\r\n  get r() { return Number(this.rho); },\r\n  get w() {\r\n    const r = this.r;\r\n    const f = (w) => 0.01538 * w + w / (w + 0.08) - r;\r\n    let a = -0.0799, b = 2000;\r\n    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; f(m) > 0 ? (b = m) : (a = m); }\r\n    return (a + b) / 2;\r\n  },\r\n  get path() {\r\n    const w = this.w; let d = '';\r\n    for (let i = 0; i <= 80; i++) {\r\n      const t = i * 0.25, l = Math.max(-2, Math.min(4, (w * t) / Math.LN10));\r\n      d += (i ? 'L' : 'M') + (i * 4) + ' ' + (160 - ((l + 2) / 6) * 160).toFixed(1);\r\n    }\r\n    return d;\r\n  },\r\n  get msg() {\r\n    const r = this.r, T = Math.abs(1 / this.w);\r\n    if (r >= 1) return 'Critique prompt : les neutrons retardés ne comptent plus, la puissance explose en quelques millisecondes.';\r\n    if (Math.abs(r) < 0.005) return 'Critique : la puissance reste stable.';\r\n    if (r < 0) return 'Sous-critique : la puissance décroît, freinée par les neutrons retardés.';\r\n    return 'Surcritique, mais pilotable : période de ' + (T > 100 ? 'plus de 100' : T.toFixed(1)) + ' s grâce aux neutrons retardés (β ≈ 0,7 %).';\r\n  },\r\n})\" class=\"rounded-2xl bg-ink text-paper p-5 md:p-6 shadow-xl\">\r\n  <p class=\"font-display font-bold text-lg\">Faites varier la réactivité du cœur</p>\r\n  <p class=\"text-sm text-paper/70 mt-1\">Évolution de la puissance, échelle logarithmique, sur 20 secondes.</p>\r\n  <svg viewBox=\"0 0 320 160\" class=\"mt-4 w-full\" role=\"img\" :aria-label=\"'Puissance du réacteur pour une réactivité de ' + r.toFixed(2) + ' dollar'\">\r\n    <line x1=\"0\" x2=\"320\" y1=\"0\" y2=\"0\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"40\" y2=\"40\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"80\" y2=\"80\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"120\" y2=\"120\" stroke=\"#ffffff\" stroke-opacity=\".12\"/><line x1=\"0\" x2=\"320\" y1=\"160\" y2=\"160\" stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <path :d=\"path\" fill=\"none\" :stroke=\"r >= 1 ? '#FF8A4C' : '#5CC8FF'\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\r\n  </svg>\r\n  <div class=\"flex justify-between text-xs text-paper/60 mt-1\"><span>0 s</span><span>10 s</span><span>20 s</span></div>\r\n  <label class=\"block mt-5 text-sm font-semibold\">Réactivité : <span x-text=\"(r>0?'+':'') + r.toFixed(2)\"></span> $\r\n    <input type=\"range\" min=\"-1\" max=\"1.1\" step=\"0.01\" x-model.number=\"rho\" class=\"mt-2 w-full accent-[#5CC8FF]\">\r\n  </label>\r\n  <p class=\"mt-3 text-sm min-h-[3.5rem]\" :class=\"r >= 1 ? 'text-[#FF8A4C] font-semibold' : 'text-paper/85'\" x-text=\"msg\"></p>\r\n</div>"
        },
        {
            "titre": "Faites Varier le coeur du réacteur",
            "sousTitre": "Modèle de cinétique neutronique à un groupe de neutrons retardés (équations de cinétique ponctuelle)",
            "html": "<div x-data=\"({\r\n  rho: 0.3,\r\n\r\n  // Paramètres physiques\r\n  Lambda: 1e-4,\r\n  beta: 0.007,\r\n  lambda: 1 / 13,\r\n\r\n  get r() {\r\n    return Number(this.rho);\r\n  },\r\n\r\n  // Réactivité absolue\r\n  get rhoAbs() {\r\n    return this.r * this.beta;\r\n  },\r\n\r\n  // Facteur de prompt jump\r\n  get jump() {\r\n    return this.beta / (this.beta - this.rhoAbs);\r\n  },\r\n\r\n  // Racine lente de l'équation d'inhour\r\n  get alpha() {\r\n    const rho = this.rhoAbs;\r\n    const L = this.Lambda;\r\n    const b = this.beta;\r\n    const lambda = this.lambda;\r\n\r\n    const B = L * lambda + b - rho;\r\n    const D = B * B + 4 * L * rho * lambda;\r\n\r\n    return (2 * rho * lambda) / (B + Math.sqrt(D));\r\n  },\r\n\r\n  // Période asymptotique\r\n  get period() {\r\n    return this.alpha === 0\r\n      ? Infinity\r\n      : 1 / Math.abs(this.alpha);\r\n  },\r\n\r\n  // Puissance normalisée après le prompt jump\r\n  power(t) {\r\n    return this.jump * Math.exp(this.alpha * t);\r\n  },\r\n\r\n  // Conversion logarithmique en coordonnées SVG\r\n  y(value) {\r\n    const log = Math.max(-2, Math.min(4, Math.log10(value)));\r\n    return 160 - ((log + 2) / 6) * 160;\r\n  },\r\n\r\n  // Tracé : puissance initiale, saut, puis exponentielle\r\n  get path() {\r\n    let d = `M 0 ${this.y(1).toFixed(2)}`;\r\n    d += ` L 0 ${this.y(this.jump).toFixed(2)}`;\r\n\r\n    for (let i = 1; i <= 80; i++) {\r\n      const t = i * 0.25;\r\n      const x = i * 4;\r\n      const p = this.power(t);\r\n\r\n      d += ` L ${x} ${this.y(p).toFixed(2)}`;\r\n    }\r\n\r\n    return d;\r\n  },\r\n\r\n  get msg() {\r\n    const r = this.r;\r\n    const J = this.jump;\r\n    const a = this.alpha;\r\n    const T = this.period;\r\n\r\n    const jumpText = 'Prompt jump : puissance multipliée par ' +\r\n      J.toFixed(2) + '. ';\r\n\r\n    if (Math.abs(r) < 0.0001) {\r\n      return 'Réacteur critique : aucun saut de puissance. ' +\r\n        'La puissance reste constante.';\r\n    }\r\n\r\n    if (r < 0) {\r\n      return jumpText +\r\n        'Réacteur sous-critique : décroissance exponentielle, ' +\r\n        'période asymptotique de ' + T.toFixed(2) + ' s.';\r\n    }\r\n\r\n    return jumpText +\r\n      'Réacteur surcritique retardé : croissance exponentielle ' +\r\n      'à long terme. Période asymptotique : ' +\r\n      (T > 1000 ? 'plus de 1000' : T.toFixed(2)) + ' s.';\r\n  }\r\n})\"\r\nclass=\"rounded-2xl bg-ink text-paper p-5 md:p-6 shadow-xl\">\r\n\r\n  <p class=\"font-display font-bold text-lg\">\r\n    Faites varier la réactivité du cœur\r\n  </p>\r\n\r\n  <p class=\"text-sm text-paper/70 mt-1\">\r\n    Prompt jump et évolution exponentielle de la puissance.\r\n    Échelle logarithmique – 20 secondes.\r\n  </p>\r\n\r\n  <svg viewBox=\"0 0 320 160\"\r\n       class=\"mt-4 w-full\"\r\n       role=\"img\"\r\n       :aria-label=\"'Puissance du réacteur pour une réactivité de ' + r.toFixed(2) + ' dollar'\">\r\n\r\n    <line x1=\"0\" x2=\"320\" y1=\"0\" y2=\"0\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"40\" y2=\"40\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"80\" y2=\"80\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"120\" y2=\"120\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n    <line x1=\"0\" x2=\"320\" y1=\"160\" y2=\"160\"\r\n          stroke=\"#ffffff\" stroke-opacity=\".12\"/>\r\n\r\n    <!-- Niveau de puissance initiale -->\r\n    <line x1=\"0\" x2=\"320\"\r\n          :y1=\"y(1)\" :y2=\"y(1)\"\r\n          stroke=\"#ffffff\" stroke-dasharray=\"3 4\"\r\n          stroke-opacity=\".45\"/>\r\n\r\n    <!-- Courbe de puissance -->\r\n    <path :d=\"path\"\r\n          fill=\"none\"\r\n          :stroke=\"r >= 1 ? '#FF8A4C' : '#5CC8FF'\"\r\n          stroke-width=\"3\"\r\n          stroke-linejoin=\"round\"/>\r\n\r\n    <!-- Repère du prompt jump -->\r\n    <circle cx=\"0\" :cy=\"y(jump)\" r=\"4\"\r\n            fill=\"#FFB45C\"/>\r\n\r\n  </svg>\r\n\r\n  <div class=\"flex justify-between text-xs text-paper/60 mt-1\">\r\n    <span>0 s</span>\r\n    <span>10 s</span>\r\n    <span>20 s</span>\r\n  </div>\r\n\r\n  <label class=\"block mt-5 text-sm font-semibold\">\r\n    Réactivité :\r\n    <span x-text=\"(r > 0 ? '+' : '') + r.toFixed(2)\"></span> $\r\n\r\n    <input type=\"range\"\r\n           min=\"-1\"\r\n           max=\"0.95\"\r\n           step=\"0.01\"\r\n           x-model.number=\"rho\"\r\n           class=\"mt-2 w-full accent-[#5CC8FF]\">\r\n  </label>\r\n\r\n  <div class=\"grid grid-cols-2 gap-3 mt-4 text-sm\">\r\n\r\n    <div class=\"rounded-lg bg-white/10 p-3\">\r\n      <p class=\"text-paper/60 text-xs\">Prompt jump</p>\r\n      <p class=\"font-bold text-lg\"\r\n         x-text=\"jump.toFixed(3) + ' ×'\"></p>\r\n    </div>\r\n\r\n    <div class=\"rounded-lg bg-white/10 p-3\">\r\n      <p class=\"text-paper/60 text-xs\">Période asymptotique</p>\r\n      <p class=\"font-bold text-lg\"\r\n         x-text=\"period === Infinity ? '∞' : period.toFixed(2) + ' s'\"></p>\r\n    </div>\r\n\r\n  </div>\r\n\r\n  <p class=\"mt-4 text-sm min-h-[3.5rem]\"\r\n     :class=\"r < 0 ? 'text-[#5CC8FF]' : 'text-[#FFB45C]'\"\r\n     x-text=\"msg\">\r\n  </p>\r\n\r\n</div>\r\n"
        }
    ],
    "prerequis": [
        "Aucun pour la conférence publique.",
        "Pour le stage : bases de physique et de mathématiques niveau licence scientifique ou école d’ingénieurs. Les modules 4 à 6 restent accessibles aux profils non spécialistes."
    ],
    "modalites": [
        "Cours interactifs appuyés par des modèles physiques",
        "Études de cas : bilans neutroniques, transitoires xénon, bilans thermiques",
        "Simulations de la cinétique du cœur et des rétroactions",
        "Débats guidés sur le mix électrique et les filières",
        "Évaluation formative : quiz quotidiens et étude de cas de synthèse (1 h)"
    ],
    "ressources": "Support de cours complet, guide de référence rapide des formules clés, sélection bibliographique (MIT OpenCourseWare, AIEA, AEN)."
};

const reglages = {
    "maintenance": {
        "actif": true,
        "message": "Site en construction — nous revenons très vite. Merci de votre compréhension."
    },
    "hero_html": "<section x-data=\"{ get p() { return window.phare || null; } }\" class=\"mx-auto max-w-6xl px-5 pt-14 pb-20 grid gap-12 lg:grid-cols-[1.1fr_.9fr] items-center\">\r\n    <div>\r\n      <h1 class=\"font-display font-extrabold text-4xl md:text-6xl leading-[1.05] tracking-tight\">Comprendre un réacteur, de l’atome au réseau électrique.</h1>\r\n      <p class=\"mt-6 text-lg max-w-xl text-ink/80\">Formations conçues par un ingénieur en simulation numérique : des calculs rigoureux, des modèles que l’on manipule, des enjeux stratégiques que l’on débat.</p>\r\n      <div class=\"mt-8 flex flex-wrap gap-3\">\r\n        <a :href=\"p ? 'formation.html?slug=' + p.slug : 'catalogue.html'\" class=\"rounded-full bg-cher text-white px-6 py-3 font-semibold hover:bg-ink\">Voir la formation phare</a>\r\n        <a href=\"contact.html\" class=\"rounded-full border-2 border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-paper\">Demander un devis</a>\r\n      </div>\r\n    </div>\r\n    <div data-hero-exp></div>\r\n    </div>\r\n  </section>\r\n"
};

Object.assign(window,{themes,formations,phare,reglages,slugify});
