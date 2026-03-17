import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EquipoPage from './pages/EquipoPage';
import ServiciosPage from './pages/ServiciosPage';
import BlogPage from './pages/BlogPage';
import LibroReclamacionesPage from './pages/LibroReclamacionesPage';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/servicios" element={<ServiciosPage />} />
          <Route path="/equipo" element={<EquipoPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/libro-reclamaciones" element={<LibroReclamacionesPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
