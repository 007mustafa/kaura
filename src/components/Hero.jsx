import React from "react";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import "./Hero.css";
import confetti from "canvas-confetti";


const Hero = () => {
  const particlesInit = async (main) => {
    await loadSlim(main);
  };

  return (
    <section className="hero-section">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="hero-video">
        <source src="/videos/bg1.mp4" type="video/mp4" />
      </video>

      {/* Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" }, resize: true },
            modes: { repulse: { distance: 100, duration: 0.4 } },
          },
          particles: {
            color: { value: "#ff4500" },
            links: {
              color: "#ff0000",
              distance: 100,
              enable: true,
              opacity: 0.4,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: { default: "bounce" },
              random: false,
              speed: 50,
              straight: false,
            },
            number: { value: 50, density: { enable: true, area: 8000 } },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 4, max: 5 } },
          },
          detectRetina: true,
        }}
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Awakened by Nature. Forged by Time.
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          A journey into the ancient AI wilderness begins here.
        </motion.p>

        <motion.button
  className="hero-btn"
  whileHover={{ scale: 1.1, boxShadow: "0 0 15px #ff4500" }}
  onClick={() => {
    confetti({
      particleCount: 80,
      spread: 90,
      startVelocity: 25,
      origin: { y: 0.6 },
      colors: ["#ff4500", "#ffaa00", "#ffccaa"],
      scalar: 1.2,
    });
  }}
>
  Enter the Realm
</motion.button>


        {/* Floating & flying-in character */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <motion.img
            src="/images/char.png"
            alt="Ancient Character"
            className="hero-character"
            initial={{ x: "-100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 50, damping: 12, duration: 2 }}
            whileHover={{ scale: 1.05, rotate: 2 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
