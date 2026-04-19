import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import Studio from "./components/Studio";
import Story from "./components/Story";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Create a small wrapper for your Home page
const Home = () => (
  <>
    <Hero />
    <FeaturedWork />
    <Studio />
    <Story />
    <Contact />
  </>
);

// Create a placeholder for your new page
const CharacterDesignPage = () => (
  <div className="min-h-screen bg-black text-white flex items-center justify-center">
    <h1 className="text-6xl font-general">Character Design Portfolio</h1>
  </div>
);

function App() {
  return (
    <Router>
      <main className="relative min-h-screen w-screen overflow-x-hidden">
        <NavBar />
        <Routes>
          {/* Main Landing Page */}
          <Route path="/" element={<Home />} />
          
          {/* New Project Page */}
          <Route path="/character-design" element={<CharacterDesignPage />} />
        </Routes>
        <Footer />
      </main>
    </Router>
  );
}

export default App;