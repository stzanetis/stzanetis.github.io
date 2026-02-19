import { Link } from 'react-router-dom';
import { House } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-6">
      <h1 className="doto text-[8rem] font-bold text-white leading-none">404</h1>
      <p className="text-gray-400 text-xl">This page doesn't exist.</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-[#282828] hover:bg-[#535353] text-white font-medium transition-colors duration-300"
      >
        <House size={18} />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
