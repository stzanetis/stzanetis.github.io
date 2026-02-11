import { Code, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { codingProjects } from '../data/projects';
import type { CodingProject } from '../data/projects';
import { albums } from '../data/albums';
import type { Album } from '../data/albums';

const Home = () => {

  return (
    <div className="space-y-16">
      {/*Hello World*/}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-8 text-center">Welcome to kernel_space</h2>
        <p className="text-gray-300 text-lg text-center max-w-4xl mx-auto leading-relaxed">
          This website is my personal space! In here you will find everything I do and I am passionate about, from coding projects, to hands-on DIY projects.
        </p>
      </section>

      {/* Featured Projects */}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-8 text-center">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {codingProjects
            .filter((project: CodingProject) => project.featured)
            .map((project: CodingProject, index: number) => (
              <Link
                key={`coding-${index}`}
                to={project.github_link}
                className="bg-[#282828] p-6 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/20">
                    <Code className="text-blue-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {Array.isArray(project.tools_used) && project.tools_used.map((tech: string, techIndex: number) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))
          }
          {albums
            .filter((album: Album) => album.featured)
            .map((album: Album, index: number) => (
              <Link
                key={`photo-${index}`}
                to={`/photos/${album.id}`}
                className="bg-[#282828] p-6 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/20">
                    <Camera className="text-blue-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {album.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{album.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {album.tools_used.map((tech: string, techIndex: number) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))
          }
        </div>
      </section>
    </div>
  );
};

export default Home;