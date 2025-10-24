import { type ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="background" style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>

      {/* Content layer */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navigation />
        
        <main className="pt-16 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
        
      </div>
    </div>
  );
};

export default Layout;