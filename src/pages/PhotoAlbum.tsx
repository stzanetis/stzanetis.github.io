import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Camera, MapPin, Calendar } from 'lucide-react';
import { useState } from 'react';
import { albums, type Photo } from '../data/albums';

const PhotoAlbum = () => {
  const { albumId } = useParams<{ albumId: string }>();
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const album = albums.find(a => a.id === Number(albumId));

  if (!album) {
    return (
      <div className="text-center py-20">
        <h1 className="doto text-4xl font-bold text-white mb-4">Album Not Found</h1>
        <p className="text-gray-300 mb-8">The requested photo album could not be found.</p>
        <Link
          to="/photos"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-300"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to Albums
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link
          to="/photos"
          className="p-2 bg-[#282828] hover:bg-[#3a3a3a] transition-colors"
        >
          <ArrowLeft className="text-white" size={20} />
        </Link>
        <h1 className="doto text-3xl md:text-5xl font-bold text-white">{album.title}</h1>
      </div>

      {/* Album Info */}
      <div className="bg-[#282828] p-6 mb-8">
        <p className="text-gray-300 text-lg mb-6">{album.description}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2 text-gray-300">
            <MapPin size={16} />
            <span>{album.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <Calendar size={16} />
            <span>{new Date(album.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <Camera size={16} />
            <span>{album.camera}</span>
          </div>
          <div className="text-gray-300">
            <span className="font-medium">Lens:</span> {album.lens}
          </div>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {album.photos.map((photo) => (
          <div
            key={photo.id}
            className="group cursor-pointer bg-[#282828] overflow-hidden hover:bg-[#3a3a3a] transition-all duration-300 transform hover:scale-105 flex flex-col"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="relative overflow-hidden bg-black/20">
              <img
                src={photo.src}
                className="w-full h-[396px] object-cover"
              />
              <div className="absolute inset-0" />
            </div>
            
            <div className="p-4">
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span className="font-bold text-sm">Focal:</span> <span>{photo.settings.focal}</span>
                <span className="font-bold text-sm">Aperture:</span> <span>f/{photo.settings.aperture}</span>
                <span className="font-bold text-sm">Shutter:</span> <span>{photo.settings.shutter}</span>
                <span className="font-bold text-sm">ISO:</span> <span>{photo.settings.iso}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Photo Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="max-w-6xl max-h-full relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 bg-black/50 text-white p-2 hover:bg-black/70 transition-colors z-10"
            >
              ✕
            </button>
            
            <img
              src={selectedPhoto.src}
              className="max-w-full max-h-[800px] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoAlbum;