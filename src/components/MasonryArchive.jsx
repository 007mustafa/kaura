import React from "react";
import Masonry from "react-masonry-css";
import "./MasonryArchive.css";

const masonryItems = [
  { id: 1, image: "/images/char.png", height: 320, rotate: -2 },
  { id: 2, image: "/images/char.png", height: 480, rotate: 1 },
  { id: 3, image: "/images/char.png", height: 400, rotate: -1.5 },
  { id: 4, image: "/images/char.png", height: 360, rotate: 2 },
  { id: 5, image: "/images/char.png", height: 500, rotate: -2.5 },
  { id: 6, image: "/images/char.png", height: 450, rotate: 1.8 },
];

const breakpointColumnsObj = {
  default: 3,
  1100: 2,
  700: 1,
};

const MasonryArchive = () => {
  return (
    <section
  className="masonry-section"
  style={{
    backgroundImage: `url(${process.env.PUBLIC_URL + "/images/img1.jpg"})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    backgroundColor: "#0a0a0a", // fallback
    backgroundBlendMode: "multiply",
  }}
>

      <h2 className="masonry-title">Ancient Archive - Masonry Lore</h2>
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {masonryItems.map((item) => (
          <div
            className="masonry-item"
            key={item.id}
            style={{
              height: item.height,
              '--rotation': `${item.rotate}deg`,
            }}
          >
            <img src={item.image} alt={`Art ${item.id}`} />
          </div>
        ))}
      </Masonry>
    </section>
  );
};

export default MasonryArchive;
