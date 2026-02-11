import { Github, Linkedin, Mail, MapPin, Calendar, Download, CircleSmall } from 'lucide-react';
import { education, experience, skills, interests, profile } from '../data/about';

const About = () => {

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="text-center">
        <div className="relative inline-block mb-2">
          <img
            src={profile.image}
            alt={profile.name}
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
          />
        </div>
        <h1 className="doto text-4xl md:text-6xl font-bold text-white mb-4">
          {profile.name}
        </h1>
        
        {/* Social Links */}
        <div className="flex justify-center space-x-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 h-11 w-11 bg-[#282828] hover:bg-[#535353]"
          >
            <Github className="text-white" size={20} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 h-11 w-11 bg-[#282828] hover:bg-[#535353]"
          >
            <Linkedin className="text-white" size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="p-3 h-11 w-11 bg-[#282828] hover:bg-[#535353]"
          >
            <Mail className="text-white" size={20} />
          </a>
          <a
            href={profile.resume}
            download
            className="h-11 inline-flex items-center px-4 py-3 text-white font-semibold bg-[#282828] hover:bg-[#535353]"
          >
            <Download className="mr-2" size={18} />
            Resume
          </a>
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-4 flex items-center">
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="bg-[#282828] p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                  <p className="text-blue-400 font-medium">{edu.school}</p>
                </div>
                <div className="text-gray-400 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                {edu.points.map((point, achIndex) => (
                  <div key={achIndex} className="flex items-center space-x-2 text-gray-300">
                    <CircleSmall size={14} className="text-gray" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-4 flex items-center">
          Experience
        </h2>
        <div className="space-y-6">
          {experience.map((job, index) => (
            <div key={index} className="bg-[#282828] p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                  <p className="text-blue-400 font-medium">{job.company}</p>
                </div>
                <div className="text-gray-400 text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <Calendar size={14} />
                    <span>{job.period}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                {job.points.map((point, achIndex) => (
                  <div key={achIndex} className="flex items-center space-x-2 text-gray-300">
                    <CircleSmall size={14} className="text-gray" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-4">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, skillList], index) => (
            <div key={index} className="bg-[#282828] p-6">
              <h3 className="doto text-lg font-semibold text-white mb-4">{category}</h3>
              <div className="space-y-2">
                {skillList.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section>
        <h2 className="doto text-3xl font-bold text-white mb-4">Interests & Hobbies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="bg-[#282828] p-4 text-center transition-all duration-300 transform hover:scale-105"
            >
              <span className="text-gray-300 text-sm">{interest}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;