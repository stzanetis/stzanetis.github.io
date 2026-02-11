import { ExternalLink, Download, Calendar, Zap } from 'lucide-react';
import { diyProjects } from '../data/diy';

const DIY = () => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'Advanced': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen">
      <div className="text-center mb-12">
        <h2 className="doto sm:text-5xl font-bold text-white mb-4">DIY & Electronics Projects</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {diyProjects.map((project) => (
          <div
            key={project.id}
            className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 text-sm font-medium border ${getDifficultyColor(project.difficulty)}`}>
                  {project.difficulty}
                </span>
              </div>
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 text-sm">
                {project.duration}
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Zap size={16} />
                  <span>{project.category}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={16} />
                  <span>{new Date(project.date).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-white mb-2">Components:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.components.slice(0, 3).map((component, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-br from-[#131B75]/50 to-[#111861]/50 text-white text-sm"
                    >
                      {component}
                    </span>
                  ))}
                  {project.components.length > 3 && (
                    <span className="px-3 py-1 bg-gradient-to-br from-[#131B75]/50 to-[#111861]/50 text-white text-sm">
                      +{project.components.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex gap-3">
                {project.instructablesUrl && (
                  <a
                    href={project.instructablesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-orange-600/50 hover:bg-orange-500/50 text-white transition-colors duration-200 border border-orange-500/50 hover:border-orange-400/50 text-sm"
                  >
                    <ExternalLink size={16} />
                    Guide
                  </a>
                )}
                {project.filesUrl && (
                  <a
                    href={project.filesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-green-600/50 hover:bg-green-500/50 text-white transition-colors duration-200 border border-green-500/50 hover:border-green-400/50 text-sm"
                  >
                    <Download size={16} />
                    Files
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

export default DIY;