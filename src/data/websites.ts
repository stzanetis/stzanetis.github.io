export type Website = {
  id: number;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  date: string;
};

export const websites: Website[] = [
    {
        id: 1,
        title: 'All Paper Pack',
        description: 'A B2B e-shop platform focused on selling catering products',
        category: 'e-shop',
        technologies: ['React', 'TypeScript', 'Supabase', 'PHP'],
        image: '/images/websites/allpaperpack.png',
        liveUrl: 'https://allpaperpack.gr',
        date: '2026-01-01'
    },
    {
        id: 2,
        title: 'SPLASH',
        description: 'A web application for displaying data from a sea parameter logging and sensor hub',
        category: 'Web App',
        technologies: ['React', 'TypeScript'],
        image: '/images/websites/splash.png',
        liveUrl: 'https://stzanetis.github.io/SPLASH/',
        date: '2025-08-02'
    },
    {
        id: 3,
        title: 'SOCrates Dashboard',
        description: 'An interactive dashboard for monitoring and managing the SOCrates system',
        category: 'dashboard',
        technologies: ['React', 'TypeScript'],
        image: '/images/websites/socrates.png',
        liveUrl: 'https://socrates-ef2b.onrender.com/dashboard',
        date: '2026-03-23'
    },
];
