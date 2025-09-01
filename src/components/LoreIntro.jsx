import React from "react";
import "./LoreIntro.css";

const LoreIntro = () => {
  return (
    <section
      className="lore-section"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL + "/images/img1.jpg"})`,
      }}
    >
      <div className="lore-container">
        <h2 className="lore-heading">The Forgotten Vault</h2>
        <p className="lore-text">
          Hidden beneath the roots of ancient trees and carved into the bedrock of forgotten realms, lies the Vault — a sanctuary of relics, each holding secrets, sorrows, and powers long untold. These walls whisper forgotten chants. Every relic, a memory — every crack, a warning...
        </p>
      </div>
    </section>
  );
};

export default LoreIntro;
