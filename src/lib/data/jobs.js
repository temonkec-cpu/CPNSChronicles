// Character classes data
export const JOBS = [
  {
    id: 'warrior',
    name: 'Warrior',
    title: 'Prajurit CPNS',
    level: 1,
    image: 'https://drive.google.com/thumbnail?id=1QIRerGVzSpmQlUiySl7tCfwYM09v_xkA',
    description: 'Prajurit tangguh yang ahli dalam menghadapi soal-soal sulit dengan physical power tinggi.',
    stats: {
      hp: 100,
      mp: 20,
      atk: 15,
      def: 10,
     敏捷: 8,
      int: 5
    },
    passive: {
      name: 'Combat Training',
      effect: 'Mendapatkan +20% XP dari soal latihan'
    },
    skill: 'Sword Mastery'
  },
  {
    id: 'mage',
    name: 'Mage',
    title: 'Analis Data',
    level: 1,
    image: 'https://drive.google.com/thumbnail?id=1QIRerGVzSpmQlUiySl7tCfwYM09v_xkA',
    description: 'Ahli analisis yang menggunakan magic knowledge untuk memecahkan masalah kompleks.',
    stats: {
      hp: 70,
      mp: 80,
      atk: 8,
      def: 5,
     敏捷: 10,
      int: 20
    },
    passive: {
      name: 'Intellectual Power',
      effect: 'Mendapatkan +30% MP recovery saat istirahat'
    },
    skill: 'Knowledge Blast'
  },
  {
    id: 'rogue',
    name: 'Rogue',
    title: 'Penyurvei CPNS',
    level: 1,
    image: 'https://drive.google.com/thumbnail?id=1QIRerGVzSpmQlUiySl7tCfwYM09v_xkA',
    description: 'Penyurvei cepat yang menggunakan stealth dan precision untuk menyelesaikan soal.',
    stats: {
      hp: 80,
      mp: 40,
      atk: 12,
      def: 7,
     敏捷: 18,
      int: 10
    },
    passive: {
      name: 'Quick Study',
      effect: '10% chance untuk skip soal susah'
    },
    skill: 'Rapid Answer'
  },
  {
    id: 'cleric',
    name: 'Cleric',
    title: 'Pembimbing CPNS',
    level: 1,
    image: 'https://drive.google.com/thumbnail?id=1QIRerGVzSpmQlUiySl7tCfwYM09v_xkA',
    description: 'Pembimbing yang menggunakan healing magic untuk membantu sesama peserta.',
    stats: {
      hp: 90,
      mp: 60,
      atk: 6,
      def: 8,
     敏捷: 6,
      int: 15
    },
    passive: {
      name: 'Helping Hand',
      effect: 'Bonus 15% untuk soal yang melibatkan teamwork'
    },
    skill: 'Guidance'
  },
  {
    id: 'ranger',
    name: 'Ranger',
    title: 'Pencari Fakta',
    level: 1,
    image: 'https://drive.google.com/thumbnail?id=1QIRerGVzSpmQlUiySl7tCfwYM09v_xkA',
    description: 'Pencari fakta yang ahli dalam mencari informasi dan menghadapi tantangan di alam terbuka.',
    stats: {
      hp: 85,
      mp: 35,
      atk: 10,
      def: 9,
     敏捷: 16,
      int: 12
    },
    passive: {
      name: 'Field Research',
      effect: 'Mendapatkan bonus soal dari environment'
    },
    skill: 'Scout'
  }
];

export const getJobById = (id) => {
  return JOBS.find(job => job.id === id);
};

export const getJobByTitle = (title) => {
  return JOBS.find(job => job.name === title);
};
