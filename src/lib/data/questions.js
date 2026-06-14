export const CPNS_QUESTIONS = [
  {
    id: 1,
    category: 'TWK',
    question: 'Pancasila sebagai dasar negara Indonesia diresmikan pada tanggal...',
    options: ['17 Agustus 1945', '18 Agustus 1945', '1 Juni 1945', '28 Oktober 1928'],
    correctAnswer: 1,
    difficulty: 'easy',
    xpReward: 50
  },
  {
    id: 2,
    category: 'TWK',
    question: 'Sila pertama Pancasila berbunyi...',
    options: [
      'Kemanusiaan yang adil dan beradab',
      'Ketuhanan Yang Maha Esa',
      'Persatuan Indonesia',
      'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan'
    ],
    correctAnswer: 1,
    difficulty: 'easy',
    xpReward: 50
  },
  {
    id: 3,
    category: 'TWK',
    question: 'UUD 1945 mengandung nilai-nilai perjuangan bangsa Indonesia yang terdiri dari...',
    options: ['4 nilai', '5 nilai', '6 nilai', '7 nilai'],
    correctAnswer: 1,
    difficulty: 'medium',
    xpReward: 75
  },
  {
    id: 4,
    category: 'TIU',
    question: 'Jika A > B dan B > C, maka...',
    options: ['A < C', 'A = C', 'A > C', 'Tidak dapat ditentukan'],
    correctAnswer: 2,
    difficulty: 'easy',
    xpReward: 50
  },
  {
    id: 5,
    category: 'TIU',
    question: '2 + 4 x 3 - 6 / 2 = ...',
    options: ['12', '11', '13', '15'],
    correctAnswer: 1,
    difficulty: 'medium',
    xpReward: 75
  },
  {
    id: 6,
    category: 'TIU',
    question: 'Sebuah persegi panjang memiliki panjang 12 cm dan lebar 8 cm. Kelilingnya adalah...',
    options: ['40 cm', '96 cm', '20 cm', '32 cm'],
    correctAnswer: 0,
    difficulty: 'easy',
    xpReward: 50
  },
  {
    id: 7,
    category: 'TKP',
    question: 'Sikap yang harus dimiliki seorang PNS adalah...',
    options: [
      'Mementingkan kepentingan pribadi',
      'Bekerja dengan jujur dan bertanggung jawab',
      'Mengabaikan tugas-tugas yang diberikan',
      'Mengutamakan golongan'
    ],
    correctAnswer: 1,
    difficulty: 'easy',
    xpReward: 50
  },
  {
    id: 8,
    category: 'TKP',
    question: 'Ketika melihat rekan kerja melakukan kesalahan, sikap yang tepat adalah...',
    options: [
      'Mengabaikannya',
      'Mengkritik di depan umum',
      'Menasehati dengan baik secara pribadi',
      'Melaporkan langsung ke atasan'
    ],
    correctAnswer: 2,
    difficulty: 'medium',
    xpReward: 75
  },
  {
    id: 9,
    category: 'TWK',
    question: 'Bentuk negara Indonesia menurut UUD 1945 adalah...',
    options: ['Monarki', 'Federasi', 'Kesatuan', 'Serikat'],
    correctAnswer: 2,
    difficulty: 'easy',
    xpReward: 50
  },
  {
    id: 10,
    category: 'TIU',
    question: 'Jika suku bunga 5% per tahun dan deposito Rp 10.000.000, berapa bunga yang diterima setelah 1 tahun?',
    options: ['Rp 500.000', 'Rp 50.000', 'Rp 5.000.000', 'Rp 550.000'],
    correctAnswer: 0,
    difficulty: 'medium',
    xpReward: 75
  }
];

export const getQuestionsByCategory = (category) => {
  return CPNS_QUESTIONS.filter(q => q.category === category);
};

export const getRandomQuestions = (count = 5, difficulty = null) => {
  let filtered = difficulty 
    ? CPNS_QUESTIONS.filter(q => q.difficulty === difficulty)
    : CPNS_QUESTIONS;
  
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const CATEGORIES = [
  { id: 'TWK', name: 'Tes Wawasan Kebangsaan', color: '#4299E1' },
  { id: 'TIU', name: 'Tes Intelegensi Umum', color: '#48BB78' },
  { id: 'TKP', name: 'Tes Karakteristik Pribadi', color: '#ED8936' }
];

export const DIFFICULTY_LEVELS = [
  { id: 'easy', name: 'Mudah', multiplier: 1 },
  { id: 'medium', name: 'Sedang', multiplier: 1.5 },
  { id: 'hard', name: 'Sulit', multiplier: 2 }
];
