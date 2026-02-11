import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Gamepad2 } from 'lucide-react';
import { useState } from 'react';
import { gameDetails } from '../data/games';

const GameDetail = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);

  const game = gameDetails[Number(gameId)];

  if (!game) {
    return (
      <div className="text-center py-20">
        <h1 className="doto text-4xl font-bold text-white mb-4">Game Not Found</h1>
        <p className="text-gray-300 mb-8">The requested game could not be found.</p>
        <Link
          to="/games"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold hover:from-green-600 hover:to-blue-700 transition-all duration-300"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to Games
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link
          to="/games"
          className="p-2 bg-[#282828] hover:bg-[#3a3a3a] transition-colors"
        >
          <ArrowLeft className="text-white" size={20} />
        </Link>
        <h1 className="doto text-3xl md:text-5xl font-bold text-white">{game.title}</h1>
      </div>

      {/* Game Hero */}
      <div className="relative overflow-hidden">
        <img
          src={game.coverImage}
          alt={game.title}
          className="w-full h-64 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {game.genre.map((g, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm"
              >
                {g}
              </span>
            ))}
          </div>
          <p className="text-xl text-white/90 mb-4">{game.description}</p>
          <div className="flex flex-wrap gap-4">
            {Object.entries(game.stores).map(([store, url]) => (
              <a
                key={store}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold hover:from-green-600 hover:to-blue-700 transition-all duration-300"
              >
                <Gamepad2 className="mr-2" size={18} />
                Play on {store === 'itchIo' ? 'itch.io' : store === 'gameJolt' ? 'GameJolt' : 'Steam'}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <section className="bg-[#282828] p-6">
            <h2 className="doto text-2xl font-bold text-white mb-4">About the Game</h2>
            <p className="text-gray-300 leading-relaxed">{game.longDescription}</p>
          </section>

          {/* Features */}
          <section className="bg-[#282828] p-6">
            <h2 className="doto text-2xl font-bold text-white mb-4">Key Features</h2>
            <ul className="space-y-2">
              {game.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3 text-gray-300">
                  <span className="text-green-400 font-bold">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Screenshots */}
          <section className="bg-[#282828] p-6">
            <h2 className="doto text-2xl font-bold text-white mb-4">Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {game.screenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className="cursor-pointer overflow-hidden hover:scale-105 transition-transform duration-300"
                  onClick={() => setSelectedScreenshot(screenshot)}
                >
                  <img
                    src={screenshot}
                    alt={`Screenshot ${index + 1}`}
                    className="w-full h-48 object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Development Log */}
          <section className="bg-[#282828] p-6">
            <h2 className="doto text-2xl font-bold text-white mb-4">Latest Updates</h2>
            <ul className="space-y-3">
              {game.devLog.map((update, index) => (
                <li key={index} className="flex items-start space-x-3 text-gray-300">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>{update}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Game Stats */}
          <div className="bg-[#282828] p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Game Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Release Date</span>
                <span className="text-white">{new Date(game.releaseDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Rating</span>
                <div className="flex items-center space-x-1">
                  <Star className="text-yellow-400" size={16} />
                  <span className="text-white">{game.rating}/5.0</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Downloads</span>
                <span className="text-white">{game.downloads}</span>
              </div>
            </div>
          </div>

          {/* Platforms */}
          <div className="bg-[#282828] p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Available On</h3>
            <div className="flex flex-wrap gap-2">
              {game.platforms.map((platform, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gradient-to-br from-[#131B75]/50 to-[#111861]/50 text-white text-sm"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* System Requirements */}
          <div className="bg-[#282828] p-6">
            <h3 className="text-xl font-semibold text-white mb-4">System Requirements</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-green-400 font-medium mb-2">Minimum</h4>
                <ul className="space-y-1 text-sm text-gray-300">
                  {game.systemRequirements.minimum.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-blue-400 font-medium mb-2">Recommended</h4>
                <ul className="space-y-1 text-sm text-gray-300">
                  {game.systemRequirements.recommended.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {selectedScreenshot && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedScreenshot(null)}
        >
          <div className="max-w-6xl max-h-full relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedScreenshot(null)}
              className="absolute top-4 right-4 bg-black/50 text-white p-2 hover:bg-black/70 transition-colors z-10"
            >
              ✕
            </button>
            <img
              src={selectedScreenshot}
              alt="Screenshot"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GameDetail;