export type CodingProject = {
  id: number;
  title: string;
  description: string;
  tools_used: string[];
  date: string;
  github_link: string;
  image: string;
  featured: boolean;
};

export const codingProjects: CodingProject[] = [
  {
    id: 1,
    title: 'SpotiDown',
    description: 'SpotiDown is a Python-based program that allows users to download their Spotify music playlists from YouTube. Users can log in with their personal Spotify account and choose to download any of their playlists or favorite songs.',
    tools_used: ['Python'],
    date: '2023-12-12',
    github_link: 'https://github.com/stzanetis/SpotiDown',
    image: '/stzanetis/images/coding/spotidown.png',
    featured: true
  },
  {
    id: 2,
    title: 'Bitonic Sort in CUDA',
    description: 'A Bitonic sorting algorithm implemented with CUDA in C++',
    tools_used: ['C++', 'CUDA'],
    date: '2025-01-20',
    github_link: 'https://github.com/stzanetis/BitonicSortCUDA/tree/main',
    image: '/stzanetis/images/coding/bitonic.png',
    featured: false
  },
  {
    id: 3,
    title: 'Crypto Analysis Project',
    description: 'A repository containing project assignments for the Real Time Embedded Systems class of the Aristotle University\'s Electrical and Computer Engineering Department.',
    tools_used: ['C', 'Python'],
    date: '2025-09-20',
    github_link: 'https://github.com/stzanetis/ESPX-CryptoAnalysis',
    image: '/stzanetis/images/coding/CryptoAnalysis.png',
    featured: true
  },
  {
    id: 4,
    title: 'Parallel kNN Search in C++',
    description: 'A parallel kNN search algorithm implementation in C++',
    tools_used: ['C++'],
    date: '2024-11-20',
    github_link: 'https://github.com/stzanetis/ParallelkNNSearch/tree/main',
    image: '/stzanetis/images/coding/ParallelkNNSearch.png',
    featured: false
  },
  {
    id: 5,
    title: 'RISC-V processor using Verilog',
    description: 'A RISC-V processor implemnted in verilog as part of an assignment in the  Digital Systems Hardware in Low Level Logic 1 course',
    tools_used: ['Verilog'],
    date: '2025-01-15',
    github_link: 'https://github.com/stzanetis/RISC-VProcessor',
    image: '/stzanetis/images/coding/RISC-VProcessor.png',
    featured: false
  }
];
