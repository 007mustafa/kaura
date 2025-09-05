import React, { useRef, useEffect } from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const videoRef = useRef(null);

  const content = {
    title: "Revolutionary Innovation",
    subtitle: "Transforming the Future",
    description:
      "Experience cutting-edge technology that pushes the boundaries of what's possible. Our innovative solutions are designed to reshape industries and create unprecedented opportunities for growth and success.",
    features: [
      "Advanced AI Integration",
      "Real-time Analytics",
      "Scalable Architecture",
      "User-Centric Design",
    ],
    videoUrl: "/videos/bg1.mp4",
    imageUrl: "/images/dragon.png",
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        console.warn("Autoplay failed");
      });
    }
  }, []);

  return (
    <div className="hero-container">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="video-background"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={content.videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="video-overlay"></div>

      {/* Main Content */}
      <div className="content-container">
        <div className="content-grid">
          {/* Left: Text */}
          <div className="description-section">
            <p className="subtitle">{content.subtitle}</p>
            <h1 className="main-title">{content.title}</h1>
            <p className="main-description">{content.description}</p>

            <ul className="features-list">
              {content.features.map((feature, index) => (
                <li key={index} className="feature-item">
                  <span className="feature-bullet"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Image */}
          <div className="image-section">
            <img
              src={content.imageUrl}
              alt="Feature showcase"
              className="main-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
