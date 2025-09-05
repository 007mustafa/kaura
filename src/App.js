// src/App.js
import React from "react";
import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { motion } from "framer-motion";
import AncientArchive from "./components/AncientArchive";
import ParallaxArchive from "./components/ParallaxArchive";
import LoreIntro from "./components/LoreIntro";
import LightboxGallery from "./components/LightboxGallery";
import HeroSection from "./components/HeroSection";
import CarouselSlider from "./components/CarouselSlider";
/*import MasonryArchive from "./components/MasonryArchive";*/

function App() {
  return (
    <div className="App">
      <Hero />
      <Navbar />
      <HeroSection />
      <CarouselSlider/>
      <AncientArchive/>
      <ParallaxArchive/> 
      <LoreIntro/>
      <LightboxGallery/>
    </div>
    
  );
}

export default App;
