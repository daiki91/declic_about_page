import type { ServiceIconName } from '../components/Icons'

export const site = {
  name: 'DECLIC',
  tagline: 'Relevons les défis du leadership pour le bien commun',
  logo: '787952_4c8616deadda49b687e5bad4274ec59d~mv2.png',
  email: 'declicsud@gmail.com',
  phone: '+221 33 991 22 00',
  address: 'Immeuble Inna R-20 Colobane, Ziguinchor',
  country: 'Sénégal',
  founded: 'août 2016',
}

/**
 * Réseaux sociaux : sur le site Wix, ces icônes pointaient encore vers les
 * comptes de démo de Wix. Renseigne les vraies URL ici — une entrée vide
 * n'est pas affichée.
 */
export const socials: { name: 'Facebook' | 'Instagram' | 'LinkedIn' | 'YouTube' | 'TikTok' | 'X'; href: string }[] = [
  { name: 'Facebook', href: '' },
  { name: 'Instagram', href: '' },
  { name: 'LinkedIn', href: '' },
  { name: 'YouTube', href: '' },
  { name: 'TikTok', href: '' },
  { name: 'X', href: '' },
]

export const images = {
  heroLeft: '787952_8d8858cbdc1b45a48134e08efc0dc873~mv2.jpg',
  heroRight: '787952_2dc04ea3dbf7460bba4b9614301b93b7~mv2.jpg',
  about: '787952_8d8eabbe255e41afb3c344f16578284a~mv2.jpg',
  values: '787952_7050aa0d04f64bbabcdfa319ba3c1eef~mv2.jpg',
  footer: '787952_690492ff0aa74837b4aaab5145ea8ecc~mv2.jpg',
  pageHero: '787952_c380b642583b48cd8111e021a724a344~mv2.jpg',
}

export const aboutText = {
  intro:
    "Depuis sa création en août 2016, DECLIC s'engage à révéler le potentiel des jeunes et à construire des communautés plus résilientes grâce au leadership, à l'engagement citoyen et à l'innovation sociale.",
  story:
    "L'organisation est née comme une association portée par un bureau de trois personnes partageant une même conviction : le changement durable commence par le développement des femmes et des hommes capables d'agir pour le bien commun. En quelques années, cette vision a rassemblé une équipe grandiose, passant à huit collaborateurs en 2019, avant de devenir une organisation reconnue à l'échelle nationale.",
  prioritiesIntro: 'Dès ses débuts, DECLIC a concentré son action autour de trois priorités :',
  priorities: [
    "développer les compétences et le potentiel des jeunes par l'accès au savoir et à l'information ;",
    "promouvoir l'exemplarité et le leadership responsable de ses membres, véritables ambassadeurs du changement ;",
    "encourager l'engagement citoyen et la prise d'initiatives au service des communautés.",
  ],
  dream:
    "Cette ambition s'est accompagnée d'un rêve fort : créer un Centre de Leadership, un centre agroécologique intégré d'excellence où les jeunes pourraient se former au leadership, à l'entrepreneuriat, à l'organisation communautaire et au développement durable.",
}

export const services: { title: string; text: string; icon: ServiceIconName; tone: 'green' | 'blue' | 'mint' }[] = [
  {
    title: 'Leadership et Engagement Citoyen',
    text: "Former les jeunes et les femmes à devenir des leaders capables d'influencer positivement leurs communautés. Il s'agit de participer activement au développement local et de relever les défis collectifs en vue d'un changement durable.",
    icon: 'leadership',
    tone: 'green',
  },
  {
    title: 'Renforcement des femmes',
    text: 'DECLIC renforce le leadership des femmes en leur donnant les outils pour développer leur autonomie et contribuer au développement de leurs communautés.',
    icon: 'women',
    tone: 'blue',
  },
  {
    title: 'Art et Culture',
    text: "DECLIC crée et pratique l'art pour sensibiliser aux questions sociales et environnementales. L'organisation utilise l'expression artistique pour renforcer l'impact de ses actions communautaires.",
    icon: 'art',
    tone: 'mint',
  },
  {
    title: 'Environnement',
    text: "DECLIC agit pour la protection de l'environnement et la promotion du développement durable. L'organisation sensibilise les communautés aux questions écologiques et les soutient dans des initiatives concrètes telles que la gestion des déchets, la reforestation et l'agriculture durable.",
    icon: 'environment',
    tone: 'green',
  },
  {
    title: 'Entrepreneuriat Social',
    text: "L'entrepreneuriat social consiste à encourager la création d'entreprises qui répondent à des besoins sociaux ou environnementaux tout en étant économiquement viables. L'organisation accompagne les jeunes et les femmes dans le développement de projets innovants, en leur offrant des formations, des ressources et un soutien pour transformer leurs idées en solutions durables pour leurs communautés.",
    icon: 'entrepreneurship',
    tone: 'blue',
  },
]

export const valuesStatement =
  'Les jeunes, les femmes et les hommes défavorisés jouent leur rôle d’agents de changement dans leurs propres communautés.'

export const values = ['Comprendre', 'Inspirer', 'Stimuler', 'Motiver', 'Connecter']

export const partners = [
  { name: 'UNICEF', logo: '787952_bba20f88c7c74759b1637359ebad770f~mv2.png' },
  { name: 'USAID', logo: '1f62b0_78db520d808042f190d044601450ded0~mv2.png' },
  { name: 'PNUD', logo: '787952_8318bb305aad4870997719268959040a~mv2.png' },
  { name: 'Ambassade des États-Unis à Dakar', logo: '787952_8f737c9729604452b73c62d8b758d131~mv2.png' },
]

export const stats = [
  { value: '25', label: 'Partenaires' },
  { value: '12', label: 'Communautés' },
  { value: '150+', label: 'Événements organisés' },
  { value: '2 500+', label: 'Participants' },
]

export const engagementCards = [
  {
    title: 'Devenir partenaire',
    text: 'Associez votre organisation à nos programmes en Casamance.',
    image: '787952_c7cc22a468ac4208b675236818434cd1~mv2.jpg',
    subject: 'Devenir partenaire',
  },
  {
    title: 'Contribuez à notre travail',
    text: 'Soutenez nos actions auprès des jeunes et des femmes.',
    image: '787952_cfc7541f9d134abda86d1d9360d99b40~mv2.jpg',
    subject: 'Contribuer / faire un don',
  },
  {
    title: 'Rejoignez-nous',
    text: 'Bénévole, participant·e ou futur·e collaborateur·rice.',
    image: '787952_1f63269a4cfe4a36b8c89b09f13120da~mv2.jpg',
    subject: 'Devenir bénévole',
  },
]
