import { Calendar, Camera, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { codingProjects } from '../data/projects';
import type { CodingProject } from '../data/projects';
import { albums } from '../data/albums';
import type { Album } from '../data/albums';

const Home = () => {
  const featuredItems = useMemo(() => {
    const codingItems = codingProjects
      .filter((project: CodingProject) => project.featured)
      .map((project: CodingProject) => ({
        type: 'coding' as const,
        id: `coding-${project.id}`,
        project
      }));
    
    const albumItems = albums
      .filter((album: Album) => album.featured)
      .map((album: Album) => ({
        type: 'album' as const,
        id: `album-${album.id}`,
        album
      }));

    // Alternate starting position: album-coding, then coding-album, etc.
    const items = [];
    const maxLength = Math.max(codingItems.length, albumItems.length);
    for (let i = 0; i < maxLength; i++) {
      if (i % 2 === 0) {
        // Even rows: album first, then coding
        if (i < albumItems.length) items.push(albumItems[i]);
        if (i < codingItems.length) items.push(codingItems[i]);
      } else {
        // Odd rows: coding first, then album
        if (i < codingItems.length) items.push(codingItems[i]);
        if (i < albumItems.length) items.push(albumItems[i]);
      }
    }

    return items;
  }, []);

  return (
    <div className="space-y-16">
      {/*Hello World*/}
      <section>
        <h2 className="doto text-4xl font-bold text-white my-8 text-center">Welcome to kernel_space</h2>
        <p className="text-gray-300 text-lg text-center max-w-4xl mx-auto leading-relaxed">
          This website is my personal space! In here you will find everything I do and I am passionate about, from coding projects, to hands-on DIY projects.
        </p>
      </section>

      {/* Featured Projects */}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-8 text-center">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featuredItems.map((item) => {
            if (item.type === 'coding') {
              const project = item.project;
              return (
                <a
                  key={item.id}
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} on GitHub`}
                  className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl block group"
                >
                  <div className="relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                      <Calendar size={16} />
                      <span>{new Date(project.date).toLocaleDateString()}</span>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-white mb-2">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tools_used.map((tech: string, techIndex: number) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-gradient-to-br from-[#131B75]/50 to-[#111861]/50 text-white text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              );
            }

            const album = item.album;
            return (
              <Link
                key={item.id}
                to={`/photos/${album.id}`}
                className="bg-[#282828] overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl group lg:col-span-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 text-sm">
                    {album.photoCount} photos
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">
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
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;