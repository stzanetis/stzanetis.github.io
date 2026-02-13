import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserRound, Code, Globe, Camera, Menu, X } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/coding',   label: 'Coding',   icon: Code       },
    { path: '/photos',   label: 'Photos',   icon: Camera     },
    //{ path: '/diy',      label: 'DIY',      icon: Wrench     },
    { path: '/websites', label: 'Websites', icon: Globe      },
    //{ path: '/games',    label: 'Games',    icon: Gamepad2   },
    { path: '/about',    label: 'About',    icon: UserRound  },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-[#282828] fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="flex items-center">
          <Link to="/" className="doto text-white text-2xl hover:text-purple-300 transition-colors duration-300 font-semibold">
            kernel_space
          </Link>
        </div>
          
        {/* Desktop Navigation - hidden on mobile */}
        <div className="hidden md:flex ml-10 items-baseline space-x-4">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link key={path} to={path}
              className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-all duration-300 ${
                location.pathname === path ? 'bg-white/20 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={16} />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button - only visible on mobile */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-white p-2 hover:bg-white/10 transition-colors duration-300 rounded"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Panel - slides in from right */}
      <div
        className={`md:hidden fixed top-16 right-0 bottom-0 bg-[#282828] w-64 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col py-4">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={closeMobileMenu}
              className={`flex items-center space-x-3 px-6 py-4 text-base font-medium transition-all duration-300 ${
                location.pathname === path
                  ? 'bg-white/20 text-white border-l-4 border-purple-400'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white border-l-4 border-transparent'
              }`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Backdrop overlay - only visible when menu is open on mobile */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed top-16 left-0 right-0 bottom-0 bg-black/50 z-[-1]"
          onClick={closeMobileMenu}
        />
      )}
    </nav>
  );
};

export default Navigation;