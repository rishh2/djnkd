import AmbientMotionBg from './components/AmbientMotionBg';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BioTelemetrySection from './components/BioTelemetrySection';
import AudioDeckSection from './components/AudioDeckSection';
import VisualsGallerySection from './components/VisualsGallerySection';
import TourDatesSection from './components/TourDatesSection';
import PressSection from './components/PressSection';
import TechRiderSection from './components/TechRiderSection';
import BookingSection from './components/BookingSection';

export default function App() {
  return (
    <>
      <AmbientMotionBg />
      <div className="editorial-grain" aria-hidden="true" />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection />
        <BioTelemetrySection />
        <AudioDeckSection />
        <VisualsGallerySection />
        <TourDatesSection />
        <PressSection />
        <TechRiderSection />
        <BookingSection />
      </main>
    </>
  );
}
