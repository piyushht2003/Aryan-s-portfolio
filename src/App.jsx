import About from "./components/FeaturedWork";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Studio";
import Story from "./components/Story";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Studio from "./components/Studio";
import FeaturedWork from "./components/FeaturedWork";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar />
      <Hero />
      <FeaturedWork />
      <Studio />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
