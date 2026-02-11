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
        image: '/kernel_space/images/websites/allpaperpack.png',
        liveUrl: 'https://allpaperpack.gr',
        date: '2026-01-01'
    },
    {
        id: 2,
        title: 'SPLASH',
        description: 'A web application for displaying data from a sea parameter logging and sensor hub',
        category: 'Web App',
        technologies: ['React', 'TypeScript'],
        image: '/kernel_space/images/websites/splash.png',
        liveUrl: 'https://stzanetis.github.io/SPLASH/',
        date: '2025-08-02'
    }
];
