import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FilterSidebar } from './components/FilterSidebar';
import { TemplateGrid } from './components/TemplateGrid';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <div className="flex">
        <FilterSidebar />
        <TemplateGrid />
      </div>
      <Footer />
    </div>
  );
}