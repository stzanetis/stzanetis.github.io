import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Camera, MapPin, Calendar, Download, Heart, Eye } from 'lucide-react';
import { useState } from 'react';
import { albumDetails, type Photo } from '../data/albums';

const PhotoAlbum = () => {
  const { albumId } = useParams<{ albumId: string }>();
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const album = albumDetails[Number(albumId)];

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {album.photos.map((photo) => (
          <div
            key={photo.id}
            className="group cursor-pointer bg-[#282828] overflow-hidden hover:bg-[#3a3a3a] transition-all duration-300 transform hover:scale-105"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="relative overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="text-white" size={16} />
              </div>
            </div>
            
            {photo.caption && (
              <div className="p-4">
                <p className="text-gray-300 text-sm">{photo.caption}</p>
                <div className="flex justify-between items-center mt-2 text-xs text-gray-400">
                  <span>{photo.settings.focal}</span>
                  <span>{photo.settings.aperture}</span>
                  <span>{photo.settings.shutter}</span>
                  <span>ISO {photo.settings.iso}</span>
                </div>
              </div>
            )}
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
              alt={selectedPhoto.alt}
              className="max-w-full max-h-full object-contain"
            />
            
            {selectedPhoto.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white mb-2">{selectedPhoto.caption}</p>
                <div className="flex justify-between items-center text-sm text-gray-300">
                  <div className="flex space-x-4">
                    <span>{selectedPhoto.settings.focal}</span>
                    <span>{selectedPhoto.settings.aperture}</span>
                    <span>{selectedPhoto.settings.shutter}</span>
                    <span>ISO {selectedPhoto.settings.iso}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 bg-white/20 hover:bg-white/30 transition-colors">
                      <Heart size={16} />
                    </button>
                    <button className="p-2 bg-white/20 hover:bg-white/30 transition-colors">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoAlbum;