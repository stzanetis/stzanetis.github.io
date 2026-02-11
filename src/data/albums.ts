export type Album = {
  id: number;
  title: string;
  description: string;
  image_url: string;
  coverImage: string;
  tools_used: string[];
  date: string;
  photoCount: number;
  location: string;
  camera: string;
  settings: string;
  featured: boolean;
};

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  settings: {
    iso: string;
    aperture: string;
    shutter: string;
    focal: string;
  };
};

export type PhotoAlbumData = {
  id: number;
  title: string;
  description: string;
  location: string;
  date: string;
  camera: string;
  lens: string;
  photos: Photo[];
};

export const albums: Album[] = [
  {
    id: 1,
    title: 'Urban Landscapes',
    description: 'Capturing the beauty and complexity of modern cityscapes',
    image_url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=600&fit=crop',
    tools_used: ['Canon EOS R5', '24-70mm f/2.8L'],
    date: '2024-09-15',
    photoCount: 6,
    location: 'New York City, USA',
    camera: 'Canon EOS R5',
    settings: '24-70mm f/2.8L',
    featured: true
  },
  // Add more albums here
];

export const albumDetails: Record<number, PhotoAlbumData> = {
  1: {
    id: 1,
    title: 'Urban Landscapes',
    description: 'Capturing the beauty and complexity of modern cityscapes during golden hour and blue hour.',
    location: 'New York City, USA',
    date: '2024-09-15',
    camera: 'Canon EOS R5',
    lens: '24-70mm f/2.8L',
    photos: [
      {
        id: '1',
        src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=600&fit=crop',
        alt: 'Manhattan skyline at golden hour',
        caption: 'The Manhattan skyline illuminated by the warm glow of golden hour',
        settings: { iso: '100', aperture: 'f/8', shutter: '1/125s', focal: '35mm' }
      },
      {
        id: '2',
        src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop',
        alt: 'Brooklyn Bridge perspective',
        caption: 'Architectural marvel of the Brooklyn Bridge from a unique perspective',
        settings: { iso: '200', aperture: 'f/11', shutter: '1/60s', focal: '24mm' }
      },
      {
        id: '3',
        src: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop',
        alt: 'Times Square energy',
        caption: 'The vibrant energy and lights of Times Square at dusk',
        settings: { iso: '800', aperture: 'f/5.6', shutter: '1/30s', focal: '50mm' }
      },
      {
        id: '4',
        src: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&h=600&fit=crop',
        alt: 'Central Park aerial',
        caption: 'Central Park creating a green oasis in the urban jungle',
        settings: { iso: '100', aperture: 'f/8', shutter: '1/250s', focal: '70mm' }
      },
      {
        id: '5',
        src: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=800&h=600&fit=crop',
        alt: 'Brooklyn waterfront',
        caption: 'Reflections of the city lights on the Brooklyn waterfront',
        settings: { iso: '400', aperture: 'f/4', shutter: '1/15s', focal: '35mm' }
      },
      {
        id: '6',
        src: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop',
        alt: 'One World Trade Center',
        caption: 'The majestic One World Trade Center reaching into the clouds',
        settings: { iso: '100', aperture: 'f/11', shutter: '1/125s', focal: '24mm' }
      }
    ]
  }
  // Add more album details here
};
