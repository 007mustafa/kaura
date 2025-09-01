import React from "react";
import { motion } from "framer-motion";
import "./AncientArchive.css";

const artworks = [
  {
    id: 1,
    title: "Ethereal Guardian",
    image: "/images/char.png",
  },
  {
    id: 2,
    title: "Forgotten Temple",
    image: "/images/char.png",
  },
  {
    id: 3,
    title: "Nature’s Sentinel",
    image: "/images/char.png",
  },
  // Add more artworks as needed
];

const fadeInVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

const AncientArchive = () => {
  return (
    <section className="ancient-archive-section">
      <h2 className="archive-title">Ancient Archive</h2>
      <div className="artwork-grid">
        {artworks.map((art, index) => (
          <motion.div
            key={art.id}
            className="art-card"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInVariant}
          >
            <img src={art.image} alt={art.title} className="art-image" />
            <h3 className="art-title">{art.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AncientArchive;
