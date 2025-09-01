import React, { useState } from 'react';
import './ParallaxArchive.css';
import Tilt from 'react-parallax-tilt';

const artworks = [
  { id: 1, image: '/images/char.png', lore: "Lost in the whispering woods." },
  { id: 2, image: '/images/char.png', lore: "Secrets carved in stone." },
  { id: 3, image: '/images/char.png', lore: "A relic of a forgotten war." },
  { id: 4, image: '/images/char.png', lore: "Magic flows in these veins." },
];

const getRandomLore = () => {
  const random = Math.floor(Math.random() * artworks.length);
  return artworks[random].lore;
};

const ArtworkParallaxFlip = () => {
  const [flippedCards, setFlippedCards] = useState({});

  const handleClick = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="art-section-flip">
      <h2 className="art-title-flip">Ancient Archive - Flip Lore</h2>
      <div className="art-grid-flip">
        {artworks.map((art) => (
          <Tilt glareEnable={true} glareMaxOpacity={0.3} glareColor="#fff" glarePosition="bottom" key={art.id}>
            <div
              className={`flip-card ${flippedCards[art.id] ? 'flipped' : ''}`}
              onClick={() => handleClick(art.id)}
            >
              <div className="flip-inner">
                <div className="flip-front">
                  <img src={art.image} alt={`Artwork ${art.id}`} />
                </div>
                <div className="flip-back">
                  <p className="lore-text">{getRandomLore()}</p>
                </div>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default ArtworkParallaxFlip;
