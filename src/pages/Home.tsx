import { Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState} from 'react';
import { supabase } from '../lib/supabase';

type CodingProject = {
  id: number;
  title: string;
  description: string;
  tools_used: string[] | string | null;
  date: string;
  github_link: string;
  image_url: string;
  featured: boolean;
};

const Home = () => {
  const [codingProjects, setCodingProjects] = useState<CodingProject[]>([]);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      const [projectsRes] = await Promise.all([
        supabase
          .from('projects')
          .select('id,title,description,tools_used,date,github_link,image_url,featured')
          .order('id', { ascending: false }),
      ]);

      if (ignore) return;

      setCodingProjects((projectsRes.data ?? []) as CodingProject[]);
    };

    load();
    return () => {
      ignore = true;
    };
  }, []);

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
            .filter(project => project.featured)
            .map((project, index) => (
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
                      {Array.isArray(project.tools_used) && project.tools_used.map((tech, techIndex) => (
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