import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Coding from './pages/Coding';
//import Photos from './pages/Photos';
//import PhotoAlbum from './pages/PhotoAlbum';
//import DIY from './pages/DIY';
import Websites from './pages/Websites';
//import Games from './pages/Games';
//import GameDetail from './pages/GameDetail';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/coding" element={<Coding />} />
          {/*<Route path="/photos" element={<Photos />} />*/}
          {/*<Route path="/photos/:albumId" element={<PhotoAlbum />} />*/}
          {/*<Route path="/diy" element={<DIY />} />*/}
          <Route path="/websites" element={<Websites />} />
          {/*<Route path="/games" element={<Games />} />*/}
          {/*<Route path="/games/:gameId" element={<GameDetail />} />*/}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
