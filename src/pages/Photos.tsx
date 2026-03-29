import { Link } from 'react-router-dom';
import { Calendar, Camera, MapPin } from 'lucide-react';
import { albums } from '../data/albums';

const Photos = () => {

  return (
    <div className="min-h-screen">
      <div className="text-center mb-12">
        <h2 className="doto sm:text-5xl font-bold text-white mb-4">Photography</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {[...albums]
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((album) => (
          <Link
            key={album.id}
            to={`/photos/${album.id}`}
            className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="relative overflow-hidden">
              <img
                src={album.coverImage}
                alt={album.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 text-sm">
                {album.photoCount} photos
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                {album.title}
              </h3>
              <p className="text-gray-300 mb-4 line-clamp-2">{album.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={16} />
                  <span>{new Date(album.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <MapPin size={16} />
                  <span>{album.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Camera size={16} />
                  <span>{album.camera}</span>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {album.lens}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      
    </div>
  );
};

export default Photos;