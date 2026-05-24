export type Album = {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  date: string;
  photoCount: number;
  location: string;
  camera: string;
  featured: boolean;
  photos: Photo[];
};

export type Photo = {
  id: string;
  src: string;
  settings: {
    iso: string;
    aperture: string;
    shutter: string;
    focal: string;
  };
};

export const albums: Album[] = [
  {
    id: 1,
    title: 'Landscapes in Ioannina',
    description: 'Capturing the beauty and simplicity of nature inside a city',
    coverImage: '/images/albums/giannena/DSC_2779.jpg',
    date: '2024-09-15',
    photoCount: 7,
    location: 'Ioannina, Greece',
    camera: 'Nikon D80',
    featured: true,
    photos: [
      { id: '1', src: '/images/albums/giannena/DSC_2667.jpg', settings: { iso: '160', aperture: '5.6', shutter: '1/125s', focal: '34mm' } },
      { id: '2', src: '/images/albums/giannena/DSC_2770.jpg', settings: { iso: '100', aperture: '9', shutter: '1/320s', focal: '31mm' } },
      { id: '3', src: '/images/albums/giannena/DSC_2779.jpg', settings: { iso: '140', aperture: '5.6', shutter: '1/500s', focal: '70mm' } },
      { id: '4', src: '/images/albums/giannena/DSC_2824.jpg', settings: { iso: '320', aperture: '5.6', shutter: '1/125s', focal: '80mm' } },
      { id: '5', src: '/images/albums/giannena/DSC_2846.jpg', settings: { iso: '100', aperture: '6.3', shutter: '1/160s', focal: '31mm' } },
      { id: '6', src: '/images/albums/giannena/DSC_2854.jpg', settings: { iso: '100', aperture: '8', shutter: '1/250s', focal: '52mm' } },
      { id: '7', src: '/images/albums/giannena/DSC_2859.jpg', settings: { iso: '140', aperture: '5.6', shutter: '1/500s', focal: '75mm' } }
    ]
  },
  {
    id: 2,
    title: 'Nights Out',
    description: 'Nights out in Giannitsa',
    coverImage: '/images/albums/giannitsa/_DSC6134_1.jpg',
    date: '2020-04-26',
    photoCount: 4,
    location: 'Giannitsa, Greece',
    camera: 'Sony SLT-A37',
    featured: true,
    photos: [
      { id: '1', src: '/images/albums/giannitsa/_DSC6134_1.jpg', settings: { iso: '1600', aperture: '4', shutter: '1/25s', focal: '55mm' } },
      { id: '2', src: '/images/albums/giannitsa/_DSC2153.jpg', settings: { iso: '3200', aperture: '5.6', shutter: '1/4000s', focal: '300mm' } },
      { id: '3', src: '/images/albums/giannitsa/_DSC8165.jpg', settings: { iso: '2000', aperture: '4', shutter: '1/60s', focal: '20mm' } },
      { id: '4', src: '/images/albums/giannitsa/_DSC8286.jpg', settings: { iso: '3200', aperture: '5.6', shutter: '1/30s', focal: '50mm' } }
    ]
  },
  {
    id: 3,
    title: 'Summer Chios',
    description: 'A collection of summer memories from the island of Chios.',
    coverImage: '/images/albums/chios/_DSC9352.jpg',
    date: '2022-07-26',
    photoCount: 7,
    location: 'Chios, Greece',
    camera: 'Sony SLT-A37',
    featured: false,
    photos: [
      { id: '1', src: '/images/albums/chios/_DSC9352.jpg', settings: { iso: '100', aperture: '13', shutter: '1/250s', focal: '28mm' } },
      { id: '2', src: '/images/albums/chios/_DSC9381.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/500s', focal: '55mm' } },
      { id: '3', src: '/images/albums/chios/_DSC9445.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/250s', focal: '26mm' } },
      { id: '4', src: '/images/albums/chios/_DSC9479.jpg', settings: { iso: '100', aperture: '7.1', shutter: '1/80s', focal: '20mm' } },
      { id: '5', src: '/images/albums/chios/_DSC9481.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/50s', focal: '35mm' } },
      { id: '6', src: '/images/albums/chios/_DSC9566.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/160s', focal: '28mm' } },
      { id: '7', src: '/images/albums/chios/_DSC9612.jpg', settings: { iso: '3200', aperture: '3.5', shutter: '1/10s', focal: '20mm' } }
    ]
  },
  {
    id: 4,
    title: 'West Crete Views',
    description: 'Goat grazing, coastline views toward Mt. Athos, and waterfalls from western Crete.',
    coverImage: '/images/albums/krhth/_DSC8741.jpg',
    date: '2021-08-10',
    photoCount: 7,
    location: 'Crete, Greece',
    camera: 'Sony SLT-A37',
    featured: true,
    photos: [
      { id: '1', src: '/images/albums/krhth/_DSC8741.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/2000s', focal: '22mm' } },
      { id: '2', src: '/images/albums/krhth/_DSC8752.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/2000s', focal: '50mm' } },
      { id: '3', src: '/images/albums/krhth/_DSC8762.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/2000s', focal: '22mm' } },
      { id: '4', src: '/images/albums/krhth/_DSC8853.jpg', settings: { iso: '100', aperture: '8', shutter: '1/250s', focal: '18mm' } },
      { id: '5', src: '/images/albums/krhth/_DSC8868.jpg', settings: { iso: '800', aperture: '5.6', shutter: '1/4000s', focal: '55mm' } },
      { id: '6', src: '/images/albums/krhth/_DSC8876.jpg', settings: { iso: '400', aperture: '5.6', shutter: '1/2000s', focal: '55mm' } },
      { id: '7', src: '/images/albums/krhth/_DSC8899.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/100s', focal: '55mm' } }
    ]
  },
  {
    id: 5,
    title: 'Day in the City',
    description: 'A day spent wandering around Thessaloniki, Greece.',
    coverImage: '/images/albums/thessaloniki/_DSC0031.jpg',
    date: '2023-08-23',
    photoCount: 9,
    location: 'Thessaloniki',
    camera: 'Sony SLT-A37',
    featured: false,
    photos: [
      { id: '1', src: '/images/albums/thessaloniki/_DSC0031.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/1000s', focal: '50mm' } },
      { id: '2', src: '/images/albums/thessaloniki/_DSC0073.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/1000s', focal: '40mm' } },
      { id: '3', src: '/images/albums/thessaloniki/_DSC6780.jpg', settings: { iso: '100', aperture: '5.6', shutter: '1/1250s', focal: '200mm' } },
      { id: '4', src: '/images/albums/thessaloniki/_DSC6802.jpg', settings: { iso: '100', aperture: '4', shutter: '1/1250s', focal: '55mm' } },
      { id: '5', src: '/images/albums/thessaloniki/_DSC6844.jpg', settings: { iso: '800', aperture: '4', shutter: '1/4000s', focal: '55mm' } },
      { id: '6', src: '/images/albums/thessaloniki/_DSC9751.jpg', settings: { iso: '100', aperture: '4', shutter: '1/1000s', focal: '55mm' } },
      { id: '7', src: '/images/albums/thessaloniki/_DSC9757.jpg', settings: { iso: '100', aperture: '4', shutter: '1/1000s', focal: '55mm' } },
      { id: '8', src: '/images/albums/thessaloniki/_DSC9759.jpg', settings: { iso: '100', aperture: '4', shutter: '1/1000s', focal: '55mm' } },
      { id: '9', src: '/images/albums/thessaloniki/_DSC9802.jpg', settings: { iso: '100', aperture: '9', shutter: '1/320s', focal: '40mm' } }
    ]
  }
];
