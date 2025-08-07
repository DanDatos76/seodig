import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Map from './components/Map';
import FeaturedSlider from './components/FeaturedSlider';
import ProcessSection from './components/ProcessSection';
import Footer from './components/Footer';
import Logos from './components/logos';
import Contact from './components/Contact';
import Solutions from './components/Solutions';
import TestimonialsSlider from './components/TestimonialsSlider';

function App() {
  return (
    <Router>
      <Header /> {/* Esto se muestra siempre */}
      <Routes>
        {/* Página principal */}
        <Route 
          path="/" 
          element={
            <>
              <Hero />
              <Services />
              <Map />
              <FeaturedSlider />
              <ProcessSection />
              <TestimonialsSlider />
              <Footer />
            </>
          } 
        />

        {/* Ruta para Solutions */}
        <Route 
          path="/solutions" 
          element={<Solutions />} 
        />

        {/* Agregá más rutas si es necesario */}
      </Routes>
    </Router>
  );
}

export default App;
