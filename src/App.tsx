import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import WhyVillage from "./components/WhyVillage";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import Activities from "./components/Activities";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}

      <Navbar />
      <Hero />
      <Stats />
      <WhyVillage />
      <Destinations />
      <Activities />
      <Packages />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
export default App;
