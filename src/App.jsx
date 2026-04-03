import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Locations from './components/Locations';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-charcoal min-h-screen selection:bg-gold selection:text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
        <Gallery />
        <Testimonials />
        <Locations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
