import React, { useRef } from "react";
import { useContent } from "../context/ContentContext";
import LoadingScreen from "./LoadingScreen";
import Header from "./Header";
import Intro from "./Intro";
import OurProducts from "./OurProducts";
import Results from "./Results";
import GlobalPresence from "./GlobalPresence";
import ClinicalEvaluation from "./ClinicalEvaluation";
import MechanismAction from "./MechanismAction";
import DoctorTestimonials from "./DoctorTestimonials";
import Reviews from "./Reviews";
import Exhibitions from "./Exhibitions";
import Footer from "./Footer";
import Marketing from "./Marketing";
import About from "./About";

function Index() {
  const { loading } = useContent();
  const aboutRef = useRef(null);
  const productsRef = useRef(null);
  const resultsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Show loading screen while API is loading
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Header
        onAboutClick={() => scrollToSection(aboutRef)}
        onProductsClick={() => scrollToSection(productsRef)}
        onResultsClick={() => scrollToSection(resultsRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />
      <Intro />
      <div ref={aboutRef}>
        <About />
      </div>
      <div ref={productsRef}>
        <OurProducts />
      </div>
      <div ref={resultsRef}>
        <Results />
      </div>
      <GlobalPresence />
      <ClinicalEvaluation />
      <MechanismAction />
      <DoctorTestimonials />
      <Reviews />
      <Marketing />
      <Exhibitions />
      <div ref={contactRef}>
        <Footer />
      </div>
    </>
  );
}

export default Index;
