import { Calendar } from 'lucide-react';
import { codingProjects } from '../data/projects';

const Coding = () => {

  return (
    <div className="min-h-screen">
      <div className="text-center mb-12">
        <h2 className="doto sm:text-5xl font-bold text-white mb-4">Coding Projects</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {codingProjects.map((project) => (
          <a
            key={project.id}
            href={project.github_link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} on GitHub`}
            className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl block group"
          >
            <div className="relative">
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={16} />
                  <span>{new Date(project.date).toLocaleDateString()}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-white mb-2">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools_used.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-br from-[#131B75]/50 to-[#111861]/50 text-white text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Coding;