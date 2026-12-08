export type Member = {
  name: string
  role: string
  photo: string
  /** Affiché(e) sur la page d'accueil */
  featured?: boolean
}

export const team: Member[] = [
  { name: 'Salif KANOUTE', role: 'Co-fondateur & Président', photo: '1ed086_be88c138a5cf4ebeaa9ae82ed78d3d33~mv2.jpg', featured: true },
  { name: 'Haby DIALLO', role: 'Co-fondatrice & Coordinatrice des programmes', photo: '1f62b0_8f87a84f516e4d3c9ea04f0a4fe0c6dd~mv2.png', featured: true },
  { name: 'Cyprien LOPY', role: 'Directeur des Programmes', photo: '1ed086_6fe7410d1ffc4c98a693fd94e92697aa~mv2.jpg', featured: true },
  { name: 'Alain Sinaï DIATTA', role: 'Développement & Apprentissage', photo: '1f62b0_25eeef80ed2448239b1a54fd75df3f0a~mv2.jpg', featured: true },
  { name: 'Pierre Maurice DIATTA', role: 'Développement Économique', photo: '787952_ec816c62b40b44b59652822ea59bbbb2~mv2.jpg', featured: true },
  { name: 'Koutoubo BODIANG', role: 'Admin & Finance', photo: '787952_148dd17380604d95837cc2a7cf7f646a~mv2.jpg', featured: true },
  { name: 'Adolphe GOMES', role: 'Informatique & Logistique', photo: '787952_5ed2210b486f4efcb516bed2bd378658~mv2.jpg', featured: true },
  { name: 'Abdoulaye KEITA', role: 'Assistant Admin & Finance', photo: '1f62b0_bb9ddfcb409d49b59e7bcee28645854f~mv2.jpg', featured: true },
  { name: 'Demba KANDE', role: 'Partenariat', photo: '787952_c9c62a436c0041969d403cf72fc941db~mv2.jpg', featured: true },
  { name: 'Stevie Aguene F. MANGA', role: 'Engagement Citoyen · Leadership jeunesse', photo: '1f62b0_f7d5e87beb4b42b794894dd1be2eaef3~mv2.jpg', featured: true },
  { name: 'Khady Yama DIOP', role: 'Mobilisation des Ressources', photo: '1f62b0_90b5f676bc114675b3408b7c4ad3f443~mv2.jpg', featured: true },
  { name: 'Youssouph MBALLO', role: "Bureau d'Information Communautaire (BIC)", photo: '787952_7adc4d6ac98f4a96afc0c2ba848d795c~mv2.jpg', featured: true },
  { name: 'Louis Dandan Boye MENDY', role: 'Suivi & Évaluation', photo: '787952_eecf6019f3384dffacfedb7f7939302c~mv2.jpg', featured: true },
  { name: 'Mouhamed Cheikh SANE', role: 'Plateforme NOKEN', photo: '787952_2bd87ab9df5d48cc8297daad06e9f72d~mv2.jpg', featured: true },
  { name: 'Mamadou Ramata DIALLO', role: 'Statistiques', photo: '787952_74263e1fa0f349069706723f0749519f~mv2.jpg', featured: true },
  { name: 'Alassane BALDE', role: 'Responsable de la communication', photo: '1f62b0_c57535e5dfea4572b11d6c09e810efbd~mv2.jpg' },
  { name: 'Khemes DIONE', role: "Chargé de l'entrepreneuriat et du développement territorial", photo: '787952_30fa3cf6fbfd4350b93c8b83da3338eb~mv2.jpg' },
  { name: 'Rokhietou MANE', role: 'Chargée de protection', photo: '1f62b0_5913989689aa47b885ab26be5e890c08~mv2.jpg' },
  { name: 'Marième SONKOTICO', role: '', photo: 'f892b6_c579daec32f643498e5e56c36512fa6b~mv2.jpg' },
  { name: 'Khalifa MANÉ', role: 'Conducteur', photo: '1f62b0_dacf4327e827451db7e41b25441853f8~mv2.jpg' },
]
