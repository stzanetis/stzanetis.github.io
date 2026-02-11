export type CodingProject = {
  id: number;
  title: string;
  description: string;
  tools_used: string[];
  date: string;
  github_link: string;
  image_url: string;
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
    image_url: 'https://raw.githubusercontent.com/stzanetis/SpotiDown/master/docs/assets/screenshot_cli.png',
    featured: true
  },
  {
    id: 2,
    title: 'Bitonic Sort in CUDA',
    description: 'A Bitonic sorting algorithm implemented with CUDA in C++',
    tools_used: ['C++', 'CUDA'],
    date: '2025-01-20',
    github_link: 'https://github.com/stzanetis/BitonicSortCUDA/tree/main',
    image_url: 'https://i.sstatic.net/i6TQe.png',
    featured: false
  },
  {
    id: 3,
    title: 'Crypto Analysis Project',
    description: 'A repository containing project assignments for the Real Time Embedded Systems class of the Aristotle University\'s Electrical and Computer Engineering Department.',
    tools_used: ['C', 'Python'],
    date: '2025-09-20',
    github_link: 'https://github.com/stzanetis/ESPX-CryptoAnalysis',
    image_url: 'https://static.vecteezy.com/system/resources/previews/038/236/595/non_2x/cryptocurrency-trading-financial-market-candles-and-indicators-with-volume-chart-blue-color-technology-background-trade-chart-of-forex-cryptocurrency-stock-market-and-binary-option-vector.jpg',
    featured: true
  },
  {
    id: 4,
    title: 'Parallel kNN Search in C++',
    description: 'A parallel kNN search algorithm implementation in C++',
    tools_used: ['C++'],
    date: '2024-11-20',
    github_link: 'https://github.com/stzanetis/ParallelkNNSearch/tree/main',
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH8nLcKt6a8BsJGG86VZrg9kzGm-tPx8SgOg&s',
    featured: false
  }
];
