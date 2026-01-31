import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Collections from './pages/Collections';
import DesignOutfit from './pages/DesignOutfit';
import Branches from './pages/Branches';
import About from './pages/About';
import Events from './pages/Events';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-luxury-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/design-outfit" element={<DesignOutfit />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
