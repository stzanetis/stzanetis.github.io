import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Coding from './pages/Coding';
import Photos from './pages/Photos';
import PhotoAlbum from './pages/PhotoAlbum';
import Websites from './pages/Websites';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/photos/:albumId" element={<PhotoAlbum />} />
          <Route path="/websites" element={<Websites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
