import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Menu from '@/components/Menu';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';

function App() {
  return (
    <div className="relative min-h-screen bg-black">
      <ScrollProgress />
      <Hero />
      <Stats />
      <Menu />
      <Reviews />
      <Footer />
    </div>
  );
}

export default App;
