import { ExternalLink, Calendar } from 'lucide-react';
import { games } from '../data/games';

const Games = () => {
  return (
    <div className="min-h-screen">
      <div className="text-center mb-12">
        <h1 className="doto text-4xl sm:text-5xl font-bold text-white mb-4">
          Games I Made
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
          >
            <div className="relative">
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 text-sm font-medium border ${
                  game.status === 'Released' 
                    ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                    : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                }`}>
                  {game.status}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3">{game.title}</h3>
              <p className="text-gray-300 mb-4">{game.description}</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={16} />
                  <span>{new Date(game.releaseDate).toLocaleDateString()}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {game.platform.map((platform, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-br from-[#131B75]/50 to-[#111861]/50 text-white text-sm"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                {game.itchUrl && (
                  <a
                    href={game.itchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-red-600/50 hover:bg-red-500/50 text-white transition-colors duration-200 border border-red-500/50 hover:border-red-400/50"
                  >
                    <ExternalLink size={18} />
                    Itch.io
                  </a>
                )}
                {game.gamejoltUrl && (
                  <a
                    href={game.gamejoltUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-green-600/50 hover:bg-green-500/50 text-white transition-colors duration-200 border border-green-500/50 hover:border-green-400/50"
                  >
                    <ExternalLink size={18} />
                    GameJolt
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Games;