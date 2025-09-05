import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import "./CarouselSlider.css";

gsap.registerPlugin(Draggable);

const CarouselSlider = () => {
  const containerRef = useRef(null);

  const images = [
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img1.jpg",
    // "/images/img2.jpg",
    // "/images/img1.jpg",
    // "/images/img2.jpg",
   
  ];

  useEffect(() => {
    const container = containerRef.current;
    const slides = container.querySelectorAll(".slider-item");
    const total = slides.length;
    const radius = Math.max(300, slides.length * 80); // Adjust based on slide count

    // Arrange slides in a circle
    slides.forEach((slide, i) => {
      gsap.set(slide, {
        rotationY: (i * 360) / total,
        transformOrigin: `50% 50% ${-radius}px`,
        z: 0, // Ensure consistent Z positioning
      });
    });

    // Auto-spin the carousel (only rotationY)
    const spin = gsap.to(container, {
      rotationY: "+=360",
      duration: 40,
      repeat: -1,
      ease: "none",
    });

    // Draggable control
    Draggable.create(container, {
      type: "rotationY",
      inertia: true,
      onPress() {
        spin.pause();
      },
      onRelease() {
        spin.play();
      },
    });
  }, []);

  return (
    <div className="slider-wrapper">
      {/* Background with overlay */}
      <div
        className="slider-bg"
        style={{ backgroundImage: `url(${images[0]})` }}
      >
        <div className="overlay" />
      </div>

      {/* Heading */}
      <h2 className="slider-heading">
        <span className="white">My</span>{" "}
        <span className="orange">3D</span>{" "}
        <span className="black">Carousel</span>
      </h2>

      {/* Carousel */}
      <div className="slider-container" ref={containerRef}>
        {images.map((src, i) => (
          <img key={i} src={src} alt={`slide-${i}`} className="slider-item" />
        ))}
      </div>
    </div>
  );
};

export default CarouselSlider;
