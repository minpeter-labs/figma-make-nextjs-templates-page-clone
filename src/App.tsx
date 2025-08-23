import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FilterSidebar } from './components/FilterSidebar';
import { TemplateGrid } from './components/TemplateGrid';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <div className="flex">
        <FilterSidebar />
        <TemplateGrid />
      </div>
    </div>
  );
}