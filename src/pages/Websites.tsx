import { Calendar, Code } from 'lucide-react';
import { websites } from '../data/websites';

const Websites = () => {
  return (
    <div className="min-h-screen">
      <div className="text-center mb-12">
        <h2 className="doto sm:text-5xl font-bold text-white mb-4">Websites</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {websites.map((website) => (
          <a
            key={website.id}
            href={website.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl block group"
          >
            <div className="relative">
              <img
                src={website.image}
                alt={website.title}
                className="w-full h-48 object-cover"
              />
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3">{website.title}</h3>
              <p className="text-gray-300 mb-4 line-clamp-3">{website.description}</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{new Date(website.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                  <Code size={16} />
                  <span>{website.category}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-white mb-2">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {website.technologies.map((tech, index) => (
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

export default Websites;