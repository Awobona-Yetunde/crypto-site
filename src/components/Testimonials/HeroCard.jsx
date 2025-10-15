// components/HeroCard.jsx
import React from "react";

const HeroCard = ({ imageUrl, text, className = "" }) => {
  return (
    <div
      className={`bg-cover bg-center bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundAttachment: "fixed", 
      }}
    >
      <div className="bg-blue-900/70 text-white px-4 py-24 md:py-22 md:px-4">
        <p className="font-bold text-left text-5xl">{text}</p>
      </div>
    </div>
  );
};

export default HeroCard;
