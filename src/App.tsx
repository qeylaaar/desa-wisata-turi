import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import WhyVillage from "./components/WhyVillage";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import CtaBanner from "./components/CtaBanner";
import Activities from "./components/Activities";
import WisataEdukatif from "./components/WisataEdukatif";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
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
      <WisataEdukatif />
      <Packages />
      <CtaBanner />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
export default App;
