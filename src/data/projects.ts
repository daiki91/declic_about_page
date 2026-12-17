export type Project = {
  slug: string
  title: string
  /** Année(s) de mise en œuvre */
  period?: string
  /** Partenaire(s) du projet */
  partner?: string
  description: string
  /** Photo du projet (identifiant média Wix ou chemin /public). Vide = visuel de remplacement. */
  image?: string
  /** Image utilisée sur la page d'accueil si différente */
  homeImage?: string
}

export const projectsIntro =
  "Depuis sa création, DECLIC œuvre activement au renforcement des communautés de la région de la Casamance, au Sénégal, à travers la mise en œuvre de nombreux projets à fort impact dans les domaines du leadership, du développement communautaire, de l'autonomisation des jeunes et des femmes, de l'entrepreneuriat, de la culture et de la protection de l'environnement."

/** Du plus récent au plus ancien. Source : « Liste des projets et programmes DECLIC ». */
export const projects: Project[] = [
  {
    slug: 'yiriwaa',
    title: 'Feed the Future Senegal : Yiriwaa',
    period: '2024–2027',
    partner: 'USAID',
    description:
      "Projet de renforcement de l’implication communautaire de 10 000 jeunes en Casamance. L’objectif est d’accroître l’implication communautaire des jeunes en Casamance en développant les clubs 4H, en renforçant leur leadership et en améliorant l’écosystème favorable au développement positif des jeunes.",
    image: '787952_165a86f290eb4852909e0110f2e232fc~mv2.jpg',
  },
  {
    slug: 'yaakar',
    title: 'Projet Jeunesse Citoyenneté : Yaakar',
    period: '2024–2027',
    partner: 'AFD / Consortium Jeunesse Sénégal',
    description:
      "Le projet « Yaakar Jeunesse Citoyenneté » a pour objectif de renforcer l’engagement et la participation des jeunes sénégalais à la vie publique et associative : renforcer les capacités des organisations de jeunesse en termes de structuration, de programmation, d’autonomisation et de plaidoyer ; donner aux organisations de jeunesse les moyens d’animer les territoires afin de favoriser la participation et l’expression des jeunes aux niveaux local et national ; stimuler et soutenir l’engagement citoyen des jeunes sénégalais et sénégalaises, pour leur donner l’opportunité d’être acteurs du changement.",
    image: '1ed086_e7a658bf71d648c1b7341b9f3f66aedd~mv2.jpg',
  },
  {
    slug: 'wrm',
    title: 'Gestion des ressources en eau (WRM)',
    period: '2024–2027',
    partner: 'Chemonics International',
    description:
      "Projet visant à augmenter la croissance économique inclusive grâce à une gestion améliorée et plus équitable des ressources en eau, pour les générations actuelles et futures. Il renforce la capacité des acteurs locaux à mener une gestion intégrée des ressources en eau (GIRE) dans le contexte du changement climatique, pour que l’accès à l’eau soit transparent, équitable et durable.",
    image: '787952_61347b7a52c3421198fc67fba3b07240~mv2.jpg',
  },
  {
    slug: 'fankanta-phase-2',
    title: 'Fankanta (phase 2)',
    description:
      "L’objectif général est de renforcer l’engagement des adolescents, des jeunes et des femmes pour améliorer l’offre de services essentiels dans les régions de Ziguinchor, Sédhiou, Kolda et Tambacounda.",
    image: '787952_2c16f690dcaf474d8d218c8074457a3e~mv2.jpg',
  },
  {
    slug: 'fankanta',
    title: 'Fankanta',
    period: '2023–2024',
    partner: 'UNICEF / PNUD',
    description:
      "Projet Fankanta dans les régions de Ziguinchor, Sédhiou et Kolda. L’objectif général du projet est de renforcer l’implication communautaire dans la protection et la cohésion sociale.",
    image: '787952_1626dec94bab4f61b5e98896a74ababc~mv2.jpg',
    homeImage: '787952_9b276848d7604ec0957cb72f6412781d~mv2.jpg',
  },
  {
    slug: 'inpact-jeunes',
    title: "In'Pact Jeunes",
    period: '2023–2024',
    partner: 'Initiative Développement (ID)',
    description:
      "Projet visant à renforcer l'accès et l'inclusion des jeunes dans les instances de décision impulsant le développement territorial, afin de consolider la cohésion sociale et d'améliorer leur bien-être dans les communes d'Oussouye et d'Adéane.",
    image: '1ed086_9fb238998f3449299d430b6aa5e74013~mv2.jpg',
  },
  {
    slug: 'sat',
    title: "Système d'Action Territoriale (SAT)",
    period: '2023–2024',
    partner: 'ARD / Agropole Sud',
    description:
      "Le projet SAT vise à améliorer l’efficacité de la collectivité territoriale grâce à un système intégré d’information et d’action. Il prévoit un état des lieux à 360° de la commune d’Adéane, la mise en place d’un bureau d’information communautaire et le renforcement du leadership communal par le renforcement de capacités, le mentorat et le coaching des acteurs clés de la communauté.",
    image: '787952_57413570ddb3488886e5972d33b7391b~mv2.jpg',
  },
  {
    slug: 'idee-phase-2',
    title: '« Réussir son IDÉE » (phase 2)',
    period: '2023–2024',
    partner: 'GIZ',
    description:
      "Deuxième phase du projet Initiatives pour le Développement des Dynamiques Économiques et Entrepreneuriales.",
  },
  {
    slug: 'idee',
    title: '« Réussir son IDÉE »',
    period: '2023–2024',
    partner: 'GIZ',
    description:
      "Projet d’accompagnement entrepreneurial des jeunes de la région de Ziguinchor (Initiatives pour le Développement des Dynamiques Économiques et Entrepreneuriales). Il offre à 33 jeunes et migrants de retour porteurs de MPME (micro, petites et moyennes entreprises) des mesures d’accompagnement pour créer des emplois décents et des revenus durables, en renforçant leurs compétences managériales et entrepreneuriales.",
    image: '787952_4c6f7d8aadbe449199e1b7bdaa236f9c~mv2.jpg',
  },
  {
    slug: 'cme-phases-2-3',
    title: 'Conseils Municipaux des Enfants (phases 2 et 3)',
    period: '2023–2024',
    partner: 'UNICEF',
    description:
      "Suite du projet de renforcement du leadership des Conseils Municipaux des Enfants (CME), à Bounkiling puis à Goudomp.",
  },
  {
    slug: 'cme',
    title: 'Conseils Municipaux des Enfants (phase 1)',
    period: '2023',
    partner: 'UNICEF',
    description:
      "Projet de renforcement du leadership des Conseils Municipaux des Enfants (CME), phase 1 : départements de Ziguinchor et Sédhiou. L'objectif est de promouvoir la participation des enfants en renforçant leurs capacités et en prenant en compte leurs avis sur les questions relatives à la gestion de la ville.",
    image: '1ed086_74c9e178b2e74f928c8bbc70c271f5ac~mv2.jpeg',
  },
  {
    slug: 'awe',
    title: 'Academy for Women Entrepreneurs',
    period: '2023',
    partner: 'Ambassade des États-Unis',
    description:
      "L’Academy for Women Entrepreneurs (AWE) offre aux femmes entreprenantes les connaissances, les réseaux et l’accès dont elles ont besoin pour lancer et développer des entreprises prospères, et leur donne les capacités et les ressources nécessaires pour participer à l’économie.",
    image: '1ed086_51dcf348a3114777a9a6cc15b3ab476c~mv2.jpeg',
  },
  {
    slug: 'preincubation',
    title: 'Préincubation de jeunes entrepreneurs',
    period: '2022–2023',
    partner: 'Winrock International',
    description:
      "Préincubation de 100 jeunes entrepreneurs en phase de démarrage dans la région de Ziguinchor. Le projet vise à inspirer les entrepreneurs actuels et futurs pour qu’ils concrétisent leurs idées et créent leur start-up.",
  },
  {
    slug: 'reve',
    title: '« REVE »',
    period: '2021–2022',
    partner: 'Ambassade de France / HD',
    description:
      "Recherche en faveur des Villages En retour, pour identifier les atouts, défis et besoins réels des 14 villages en retour dans l’arrondissement de Niaguis.",
    image: '1ed086_d3e67c50b9c24b8ba5c7db515f481ca7~mv2.jpg',
  },
  {
    slug: 'emank',
    title: 'EMANK',
    period: '2021–2022',
    partner: 'United Purpose',
    description:
      "Projet de renforcement des organisations communautaires intervenant autour des 4 aires marines protégées de la région de Ziguinchor : développement organisationnel, leadership, développement de partenariats…",
    image: '1ed086_5f22b9acfe924db1b70620399f9fe43e~mv2.jpeg',
  },
  {
    slug: 'noken',
    title: 'NOKEN',
    period: '2021',
    partner: 'CISV / COSPE',
    description:
      "Étude de référence sur l’accès à l’information, puis création de NOKEN, plateforme de partage d’information et d’opportunités de formation et d’affaires dans la région de Ziguinchor.",
  },
  {
    slug: 'yougo',
    title: 'YOUGO',
    period: '2020–2021',
    partner: 'Inter Alia',
    description:
      "Programme d’échanges culturels mené avec Inter Alia, qui favorise l’apprentissage par l’art et la culture. Il réunit 6 pays — Sénégal, Nigeria, Togo, Grèce, Bulgarie et Pologne — qui accueillent chacun des bootcamps de 15 jours. Chaque organisation envoie des jeunes en séjour d’apprentissage, avec un programme propre à chaque pays.",
  },
  {
    slug: 'copil',
    title: 'COPIL',
    period: '2020–2021',
    partner: 'UNICEF',
    description:
      "Consultations auprès des adolescents et des jeunes des régions de Sédhiou et Kolda, et au niveau national : 193 participants en présentiel et plus de 900 en ligne. Elles ont permis de recueillir leur avis sur l’éducation, l’engagement territorial, les crises humanitaires, l’égalité filles-garçons, le bien-être émotionnel et l’environnement.",
  },
  {
    slug: 'fepab',
    title: 'Renforcement de la FEPAB',
    period: '2020–2021',
    partner: 'Traidcraft',
    description:
      "Diagnostic et renforcement organisationnel de la Fédération des Producteurs Agroforestiers de Bignona, qui regroupe 44 GIE et 2 200 membres.",
  },
  {
    slug: 'laabanta-corona',
    title: 'Laabanta Corona',
    period: '2020',
    partner: 'UNICEF',
    description:
      "Projet d’engagement communautaire dans le cadre de la réponse au Covid-19 dans la région de Ziguinchor. 312 volontaires d’animation intercommunautaire formés en leadership, développement organisationnel et gestion du changement social. Ces volontaires ont effectué plus de 6 500 visites à domicile et mobilisé plus de 100 000 personnes dans des activités communautaires. Installation d’un bureau d’information communautaire pour collecter et mettre à disposition des données fiables afin d’améliorer l’action communautaire.",
  },
  {
    slug: 'engagement-citoyen',
    title: 'Projet Engagement Citoyen',
    period: '2018–2019',
    partner: 'PPDC',
    description:
      "Mise en œuvre d'un pilote « Engagement Citoyen » dans les régions de Ziguinchor, Sédhiou et Kolda.",
  },
  {
    slug: 'diagnostic-organisations-producteurs',
    title: 'Renforcement des organisations de producteurs',
    period: '2018–2019',
    partner: 'PPDC',
    description:
      "Diagnostic organisationnel et renforcement des capacités des organisations de producteurs de la Casamance en développement organisationnel.",
  },
  {
    slug: 'connected-challenges',
    title: 'Connected Challenges',
    period: '2018',
    partner: 'Ambassade des États-Unis',
    description:
      "Projet visant à renforcer 5 organisations au Sénégal, en Gambie, en Guinée-Bissau, en Guinée-Conakry et au Togo. Ces organisations regroupent plus de 150 leaders qui bénéficient d’un accompagnement en matière de développement organisationnel et de projets.",
  },
  {
    slug: 'leading-change-institute',
    title: 'Leading Change Institute',
    period: '2018',
    partner: 'Staley School of Leadership / Kansas State University',
    description:
      "Atelier mené avec l’Université du Kansas pour aider les institutions à mieux comprendre et conduire le changement complexe. Habituellement organisé aux États-Unis, il s’est tenu pour la première fois au Sénégal, à Ziguinchor. Il a réuni 5 pays (Gambie, Guinée-Conakry, Nigeria, Togo, Sénégal), des institutions comme le Conseil régional de la jeunesse et l’Université Assane Seck de Ziguinchor, et d’autres organisations.",
  },
  {
    slug: 'waa',
    title: '« Waa ? »',
    period: '2017',
    partner: "Département d'État américain",
    description:
      "À travers ce projet, DECLIC a mené une recherche auprès de 266 jeunes de la région pour comprendre les défis individuels et communautaires auxquels ils font face : 25 % sont liés au manque d’infrastructures et de cadres adaptés, 30 % aux comportements des jeunes eux-mêmes et 45 % au manque d’opportunités. Le projet a formé 90 jeunes de Ziguinchor et les a aidés à créer leurs propres organisations agricoles et communautaires.",
  },
  {
    slug: 'cazart',
    title: "Caz'Art Urban Fest",
    period: '2017',
    partner: 'Fonds des Cultures Urbaines (FDCU)',
    description:
      "Festival créé par DECLIC et CASA CULT URB. 112 jeunes acteurs des arts et cultures urbaines ont été renforcés et une quinzaine d’enfants initiés au recyclage.",
  },
]
