// Projets affichés dans la section « Travaux » et sur leur page détail (/project/:id).
// Pour ajouter une image de couverture : déposer le fichier dans public/ et renseigner `cover`.
export const projects = [
  {
    id: 1,
    titleKey: 'project_1_title',
    place: 'Turtwell',
    year: '2026',
    summaryKey: 'project_1_summary',
    descriptionKey: 'project_1_description',
    tech: ['Three.js', 'Nuxt', 'Vue 3', 'TypeScript', 'Tailwind CSS'],
    cover: '/rscprojects/startup/1.png',
    coverLight: true,
    images: [
      '/rscprojects/startup/1.png',
      '/rscprojects/startup/2.mp4',
      '/rscprojects/startup/3.mp4'
    ],
    href: null
  },
  {
    id: 2,
    titleKey: 'project_2_title',
    place: 'SYNLAB Toronto',
    year: '2026',
    summaryKey: 'project_2_summary',
    descriptionKey: 'project_2_description',
    tech: ['WebSockets', 'Device Motion & Orientation', 'SimSnap'],
    cover: null,
    images: [],
    href: null
  },
  {
    id: 3,
    titleKey: 'project_3_title',
    place: 'IMT Atlantique',
    year: '2026',
    summaryKey: 'project_3_summary',
    descriptionKey: 'project_3_description',
    tech: ['Unity', 'VR'],
    cover: null,
    images: [],
    href: 'https://github.com/HeineZo/MuseumFactory'
  },
  {
    id: 4,
    titleKey: 'project_4_title',
    place: 'Covéa',
    year: '2024 →',
    summaryKey: 'project_4_summary',
    descriptionKey: 'project_4_description',
    tech: ['Java', 'OpenRewrite'],
    cover: null,
    images: [],
    href: null
  }
];
