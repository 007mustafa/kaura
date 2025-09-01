import React, { useState } from "react";
import Masonry from "react-masonry-css";
import "./LightboxGallery.css";

const images = [
  { src: "/images/char.png", title: "Mystic Flame", lore: "This artwork was forged in the eternal fire..." },
  { src: "/images/char.png", title: "Nightfall", lore: "A glimpse into a forgotten age..." },
  { src: "/images/char.png", title: "Echoes of Dawn", lore: "Carved from dreams and shadows..." },
  // Add more artworks here
];

const MasonryGallery = () => {
  const [activeLore, setActiveLore] = useState(null);

  return (
    <section
      className="masonry-gallery-section"
      style={{
        backgroundImage: `url("/images/img2.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
      
    >
        <h2 className="gallery-header">Ancient Archive</h2>

      <Masonry
        breakpointCols={{ default: 3, 900: 2, 600: 1 }}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {images.map((item, idx) => (
          <div
            key={idx}
            className="masonry-card"
            onClick={() => setActiveLore(activeLore === idx ? null : idx)}
          >
            {activeLore === idx ? (
              <div className="card-lore">
                <h3 className="lore-title">{item.title}</h3>
                <p className="lore-text">{item.lore}</p>
              </div>
            ) : (
              <img src={item.src} alt={item.title} className="masonry-image" />
            )}
          </div>
        ))}
      </Masonry>
    </section>
  );
};

export default MasonryGallery;
