export type Project = {
  slug: string
  title: string
  description: string
  /** Photo du projet (identifiant média Wix ou chemin /public). Vide = visuel de remplacement. */
  image?: string
  /** Affiché sur la page d'accueil */
  featured?: boolean
  /** Image utilisée sur la page d'accueil si différente */
  homeImage?: string
}

export const projectsIntro =
  "Depuis sa création, DECLIC œuvre activement au renforcement des communautés de la région de la Casamance, au Sénégal, à travers la mise en œuvre de nombreux projets à fort impact dans les domaines du leadership, du développement communautaire, de l'autonomisation des jeunes et des femmes, de l'entrepreneuriat, de la culture et de la protection de l'environnement."

export const projects: Project[] = [
  {
    slug: 'yiriwaa',
    title: 'Feed the Future Senegal : Yiriwaa',
    description:
      "Projet de renforcement de l’implication communautaire de 10 000 jeunes en Casamance. L’objectif est d’accroître l’implication communautaire des jeunes en Casamance en développant les clubs 4H, en renforçant leur leadership et en améliorant l’écosystème favorable au développement positif des jeunes.",
    image: '787952_165a86f290eb4852909e0110f2e232fc~mv2.jpg',
    featured: true,
  },
  {
    slug: 'yaakar',
    title: 'Projet Jeunesse Citoyenneté : Yaakar',
    description:
      "Le projet « Yaakar Jeunesse Citoyenneté » a pour objectif de renforcer l’engagement et la participation des jeunes sénégalais à la vie publique et associative : renforcer les capacités des organisations de jeunesse en termes de structuration, de programmation, d’autonomisation et de plaidoyer ; donner aux organisations de jeunesse les moyens d’animer les territoires afin de favoriser la participation et l’expression des jeunes aux niveaux local et national ; stimuler et soutenir l’engagement citoyen des jeunes sénégalais et sénégalaises, pour leur donner l’opportunité d’être acteurs du changement.",
    image: '1ed086_e7a658bf71d648c1b7341b9f3f66aedd~mv2.jpg',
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
    description:
      "Projet Fankanta dans les régions de Ziguinchor, Sédhiou et Kolda. L’objectif général du projet est de renforcer l’implication communautaire dans la protection et la cohésion sociale.",
    image: '787952_1626dec94bab4f61b5e98896a74ababc~mv2.jpg',
    featured: true,
    homeImage: '787952_9b276848d7604ec0957cb72f6412781d~mv2.jpg',
  },
  {
    slug: 'wrm',
    title: 'Gestion des ressources en eau (WRM)',
    description: '',
    image: '787952_61347b7a52c3421198fc67fba3b07240~mv2.jpg',
    featured: true,
  },
  {
    slug: 'inpact-jeunes',
    title: "In'Pact Jeunes",
    description:
      "Projet visant à renforcer l'accès et l'inclusion des jeunes dans les instances de décision impulsant le développement territorial, afin de consolider la cohésion sociale et d'améliorer leur bien-être dans les communes d'Oussouye et d'Adéane.",
    image: '1ed086_9fb238998f3449299d430b6aa5e74013~mv2.jpg',
  },
  {
    slug: 'sat',
    title: "Système d'Action Territoriale (SAT)",
    description:
      "Le projet SAT vise à améliorer l’efficacité de la collectivité territoriale grâce à un système intégré d’information et d’action. Il prévoit un état des lieux à 360° de la commune d’Adéane, la mise en place d’un bureau d’information communautaire et le renforcement du leadership communal par le renforcement de capacités, le mentorat et le coaching des acteurs clés de la communauté.",
    image: '787952_57413570ddb3488886e5972d33b7391b~mv2.jpg',
  },
  {
    slug: 'idee',
    title: '« Réussir son IDÉE »',
    description:
      "Projet d’accompagnement entrepreneurial des jeunes de la région de Ziguinchor (Initiatives pour le Développement des Dynamiques Économiques et Entrepreneuriales). Il offre à 33 jeunes et migrants de retour porteurs de MPME (micro, petites et moyennes entreprises) des mesures d’accompagnement pour créer des emplois décents et des revenus durables, en renforçant leurs compétences managériales et entrepreneuriales.",
    image: '787952_4c6f7d8aadbe449199e1b7bdaa236f9c~mv2.jpg',
    featured: true,
  },
  {
    slug: 'awe',
    title: 'Academy for Women Entrepreneurs',
    description: '',
    image: '1ed086_51dcf348a3114777a9a6cc15b3ab476c~mv2.jpeg',
  },
  {
    slug: 'cme',
    title: 'Conseils Municipaux des Enfants',
    description:
      "Projet de renforcement du leadership des Conseils Municipaux des Enfants (CME), phase 1 : départements de Ziguinchor et Sédhiou. L'objectif est de promouvoir la participation des enfants en renforçant leurs capacités et en prenant en compte leurs avis sur les questions relatives à la gestion de la ville.",
    image: '1ed086_74c9e178b2e74f928c8bbc70c271f5ac~mv2.jpeg',
  },
  {
    slug: 'reve',
    title: '« REVE »',
    description:
      "Recherche en faveur des Villages En retour, pour identifier les atouts, défis et besoins réels des 14 villages en retour dans l’arrondissement de Niaguis.",
    image: '1ed086_d3e67c50b9c24b8ba5c7db515f481ca7~mv2.jpg',
  },
  {
    slug: 'emank',
    title: 'EMANK',
    description:
      "Projet de renforcement des organisations communautaires intervenant autour des 4 aires marines protégées de la région de Ziguinchor : développement organisationnel, leadership, développement de partenariats…",
    image: '1ed086_5f22b9acfe924db1b70620399f9fe43e~mv2.jpeg',
  },
  {
    slug: 'yougo',
    title: 'YOUGO',
    description:
      "Programme d’échanges culturels mené avec Inter Alia, qui favorise l’apprentissage par l’art et la culture. Il réunit 6 pays — Sénégal, Nigeria, Togo, Grèce, Bulgarie et Pologne — qui accueillent chacun des bootcamps de 15 jours. Chaque organisation envoie des jeunes en séjour d’apprentissage, avec un programme propre à chaque pays.",
  },
  {
    slug: 'laabanta-corona',
    title: 'Laabanta Corona',
    description:
      "Projet d’engagement communautaire dans le cadre de la réponse au Covid-19 dans la région de Ziguinchor. 312 volontaires d’animation intercommunautaire formés en leadership, développement organisationnel et gestion du changement social. Ces volontaires ont effectué plus de 6 500 visites à domicile et mobilisé plus de 100 000 personnes dans des activités communautaires. Installation d’un bureau d’information communautaire pour collecter et mettre à disposition des données fiables afin d’améliorer l’action communautaire.",
  },
  {
    slug: 'engagement-citoyen',
    title: 'Projet Engagement Citoyen',
    description:
      "Mise en œuvre d'un pilote « Engagement Citoyen » dans les régions de Ziguinchor, Sédhiou et Kolda. Diagnostic organisationnel et renforcement des capacités des organisations de producteurs en Casamance.",
  },
  {
    slug: 'connected-challenges',
    title: 'Connected Challenges',
    description:
      "Projet visant à renforcer 5 organisations au Sénégal, en Gambie, en Guinée-Bissau, en Guinée-Conakry et au Togo. Ces organisations regroupent plus de 150 leaders qui bénéficient d’un accompagnement en matière de développement organisationnel et de projets.",
  },
  {
    slug: 'waa',
    title: '« Waa ? »',
    description:
      "À travers ce projet, DECLIC a mené une recherche auprès de 266 jeunes de la région pour comprendre les défis individuels et communautaires auxquels ils font face : 25 % sont liés au manque d’infrastructures et de cadres adaptés, 30 % aux comportements des jeunes eux-mêmes et 45 % au manque d’opportunités. Le projet a formé 90 jeunes de Ziguinchor et les a aidés à créer leurs propres organisations agricoles et communautaires.",
  },
]
