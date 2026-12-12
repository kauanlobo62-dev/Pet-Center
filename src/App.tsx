import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ShelfGallerySection } from './components/ShelfGallerySection';
import { VisitScheduleSection } from './components/VisitScheduleSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A1E42]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ShelfGallerySection />
        <VisitScheduleSection />
      </main>
      <Footer />
    </div>
  );
}
