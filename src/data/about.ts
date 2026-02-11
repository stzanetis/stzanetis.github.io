export type Education = {
  degree: string;
  school: string;
  period: string;
  points: string[];
};

export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export type Skills = Record<string, string[]>;

export const education: Education[] = [
  {
    degree: 'Bachelor with Integrated Masters in Electrical and Computer Engineering',
    school: 'Aristotle University of Thessaloniki',
    period: 'Oct 2021 - Present',
    points: ['Currently in the 5th year', 'Electronics and Computer Engineering']
  },
  {
    degree: 'Certificate of Proficiency in English',
    school: 'University of Michigan',
    period: 'Dec 2018',
    points: ['Level C2']
  }
];

export const experience: Experience[] = [
  {
    title: 'Software Engineer Intern',
    company: 'Information Technology Center, Aristotle University of Thessaloniki',
    location: 'Thessaloniki, Greece',
    period: 'Feb 2023 - Dec 2023',
    points: [
      'Maintained and repaired computer systems.',
      'Involvement in the management of computer labs, IT infrastructure, and library secretariats.',
      'Built a lightweight Arch linux distro to repurpose legacy hardware, enabling remote connection to university VMs'
    ]
  },
  {
    title: 'Embedded System Engineer Intern',
    company: 'AMU Additive Manufacturing Unit CERTH/ITI',
    location: 'Thessaloniki, Greece',
    period: 'Jul 2025 - Sep 2025',
    points: [
      'Developed an automation system for pest monitoring, using a solar panel and a camera for capturing images.',
      'Designed a custom PCB responsible for accommodating the array of sensors and an ESP32 controller board',
      'Developed a light-weight web application for controlling the smart trap system'
    ]
  }
];

export const skills: Skills = {
  'Programming Languages': ['JavaScript', 'C/C++', 'Python', 'Java', 'Bash'],
  'Electronics Design': ['Verilog', 'System Verilog', 'KiCAD', 'Raspberry Pi', 'Embedded MCUs']
};

export const interests: string[] = [
  'Full-stack Web Development',
  'App Development',
  'Game Development',
  'IoT and Electronics Projects',
  'Photography'
];

export const profile = {
  name: 'Savvas Tzanetis',
  image: 'https://media.licdn.com/dms/image/v2/D4E03AQH03-SlW3oe8g/profile-displayphoto-scale_400_400/B4EZmRHESTKUAg-/0/1759076174889?e=1772668800&v=beta&t=XKFoVZDZDfVuBZO2mk_RFEE0Z-1u6G1xdAsQBoa3EjM',
  github: 'https://github.com/stzanetis',
  linkedin: 'https://www.linkedin.com/in/savvas-tzanetis/',
  email: 'savvastzanetis@gmail.com',
  resume: 'https://omkohxfvqoeryfbniipv.supabase.co/storage/v1/object/sign/Resume/Tzanetis%20Savvas%20CV.pdf?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8wY2MwODk0MC1kYWVmLTQzZjktOTY1OS1hYTkzN2YwMGI2MjciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJSZXN1bWUvVHphbmV0aXMgU2F2dmFzIENWLnBkZiIsImlhdCI6MTc2MTM0NjI1MCwiZXhwIjoxNzkyODgyMjUwfQ.ftJo-UxDMokqxIgxSP1UgZEumHGXsFMOtDjtcN2UfNA'
};
