export type Album = {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  date: string;
  photoCount: number;
  location: string;
  camera: string;
  lens: string;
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
    coverImage: '/kernel_space/images/albums/giannena/DSC_2779.jpg',
    date: '2024-09-15',
    photoCount: 7,
    location: 'Ioannina, Greece',
    camera: 'Nikon D80',
    lens: '28.0-80.0 mm f/3.5-5.6',
    featured: true,
    photos: [
      {
        id: '1',
        src: '/kernel_space/images/albums/giannena/DSC_2667.jpg',
        settings: { iso: '160', aperture: 'f/5.6', shutter: '1/125s', focal: '34mm' }
      },
      {
        id: '2',
        src: '/kernel_space/images/albums/giannena/DSC_2770.jpg',
        settings: { iso: '100', aperture: 'f/9', shutter: '1/320s', focal: '31mm' }
      },
      {
        id: '3',
        src: '/kernel_space/images/albums/giannena/DSC_2779.jpg',
        settings: { iso: '140', aperture: 'f/5.6', shutter: '1/500s', focal: '70mm' }
      },
      {
        id: '4',
        src: '/kernel_space/images/albums/giannena/DSC_2824.jpg',
        settings: { iso: '320', aperture: 'f/5.6', shutter: '1/125s', focal: '80mm' }
      },
      {
        id: '5',
        src: '/kernel_space/images/albums/giannena/DSC_2846.jpg',
        settings: { iso: '100', aperture: 'f/6.3', shutter: '1/160s', focal: '31mm' }
      },
      {
        id: '6',
        src: '/kernel_space/images/albums/giannena/DSC_2854.jpg',
        settings: { iso: '100', aperture: 'f/8', shutter: '1/250s', focal: '52mm' }
      },
      {
        id: '7',
        src: '/kernel_space/images/albums/giannena/DSC_2859.jpg',
        settings: { iso: '140', aperture: 'f/5.6', shutter: '1/500s', focal: '75mm' }
      }
    ]
  }
];
