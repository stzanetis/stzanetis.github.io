export type Game = {
  id: number;
  title: string;
  description: string;
  platform: string[];
  status: 'Released' | 'In developement';
  releaseDate: string;
  image: string;
  itchUrl?: string;
  gamejoltUrl?: string;
};

export const games: Game[] = [
  {
    id: 1,
    title: 'Pong Classic',
    description: 'A quick remake of classic Pong. More like a personal project to learn how to create games :). Made in Godot.',
    platform: ['Windows'],
    status: 'Released',
    releaseDate: '2024-03-15',
    image: 'https://img.itch.zone/aW1hZ2UvMjg1MjAwMi8xODMwNTc1Ni5wbmc=/original/8vMjNk.png',
    itchUrl: 'https://username.itch.io/mystic-realms',
    gamejoltUrl: 'https://gamejolt.com/games/mystic-realms/123456'
  },
  {
    id: 2,
    title: 'Wall Breakout',
    description: 'My second Godot project. It is a "remake" of the classic game breakout from atari with a few tweaks to the design. Note that this should be considered as an exercise and not a complete game (yet) :).',
    platform: ['Windows'],
    status: 'In developement',
    releaseDate: '2024-01-20',
    image: 'https://i.gjcdn.net/public-data/games/14/67/933567/screenshots/screenshot-2024-10-24-163915-2rfju2ew.png',
    gamejoltUrl: 'https://gamejolt.com/games/cyber-runner/789012'
  }
];

// Game details for individual game pages
export type GameDetail = {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  genre: string[];
  coverImage: string;
  screenshots: string[];
  platforms: string[];
  releaseDate: string;
  status: 'released' | 'in-development' | 'prototype';
  rating: number;
  downloads: string;
  stores: {
    itchIo?: string;
    gameJolt?: string;
    steam?: string;
  };
  features: string[];
  systemRequirements: {
    minimum: string[];
    recommended: string[];
  };
  devLog: string[];
};

export const gameDetails: Record<number, GameDetail> = {
  1: {
    id: 1,
    title: 'Space Explorer',
    description: 'A 2D space exploration game featuring procedural generation, resource management, and epic space battles.',
    longDescription: 'Embark on an epic journey through the cosmos in Space Explorer, a 2D space exploration game that combines the wonder of discovery with the thrill of survival. Navigate through procedurally generated star systems, each with unique planets, resources, and challenges. Build and upgrade your spacecraft, establish trade routes, and engage in tactical combat with alien civilizations.',
    genre: ['Adventure', 'Simulation', 'Indie'],
    coverImage: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop',
    screenshots: [
      'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200&h=675&fit=crop',
      'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200&h=675&fit=crop',
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&h=675&fit=crop',
      'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=1200&h=675&fit=crop'
    ],
    platforms: ['Windows', 'Mac', 'Linux', 'Web'],
    releaseDate: '2024-08-15',
    status: 'released',
    rating: 4.6,
    downloads: '12.5K',
    stores: {
      itchIo: 'https://itch.io/space-explorer',
      gameJolt: 'https://gamejolt.com/space-explorer'
    },
    features: [
      'Procedurally generated universe with unlimited exploration',
      'Deep resource management and crafting system',
      'Strategic turn-based combat with multiple ship types',
      'Trade and diplomacy with alien civilizations',
      'Customizable spacecraft with modular upgrades',
      'Dynamic events and random encounters',
      'Beautiful pixel art graphics and ambient soundtrack'
    ],
    systemRequirements: {
      minimum: [
        'OS: Windows 7/8/10',
        'Processor: Intel Core 2 Duo or equivalent',
        'Memory: 2 GB RAM',
        'Graphics: DirectX 9 compatible',
        'DirectX: Version 9.0',
        'Storage: 500 MB available space'
      ],
      recommended: [
        'OS: Windows 10',
        'Processor: Intel Core i3 or equivalent',
        'Memory: 4 GB RAM',
        'Graphics: DirectX 11 compatible',
        'DirectX: Version 11',
        'Storage: 1 GB available space'
      ]
    },
    devLog: [
      'Added new star system generation algorithm for more diverse exploration',
      'Implemented diplomacy system with 5 unique alien factions',
      'Enhanced combat mechanics with shield and armor systems',
      'Optimized performance for smoother gameplay on older hardware'
    ]
  }
};
