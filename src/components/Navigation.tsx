import { Link, useLocation } from 'react-router-dom';
import { UserRound, Code, Camera, Wrench, Globe, Gamepad2 } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/coding',   label: 'Coding',   icon: Code       },
    //{ path: '/photos',   label: 'Photos',   icon: Camera     },
    //{ path: '/diy',      label: 'DIY',      icon: Wrench     },
    { path: '/websites', label: 'Websites', icon: Globe      },
    //{ path: '/games',    label: 'Games',    icon: Gamepad2   },
    { path: '/about',    label: 'About',    icon: UserRound  },
  ];

  return (
    <nav className="bg-[#282828] fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="flex items-center">
          <Link to="/" className="doto text-white text-2xl hover:text-purple-300 transition-colors duration-300 font-semibold">
            kernel_space
          </Link>
        </div>
          
        <div className="ml-10 flex items-baseline space-x-4">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link key={path} to={path}
              className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-all duration-300 ${
                location.pathname === path ? 'bg-white/20 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={16} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;