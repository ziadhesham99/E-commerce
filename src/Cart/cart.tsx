import React, { useState } from 'react';

// ImageHoverProject component
const ImageHoverProject: React.FC<{
  imageSrc: string;
  onHover: (src: string) => void;
  onLeave: () => void;
}> = ({ imageSrc, onHover, onLeave }) => {
  return (
    <div className="relative flex justify-center items-center p-4">
      {/* Original image div */}
      <div onMouseEnter={() => onHover(imageSrc)} onMouseLeave={onLeave}>
        <img
          src={imageSrc}
          alt="Original"
          className="w-48 h-48 border-2 border-gray-300 cursor-pointer"
        />
      </div>
    </div>
  );
};

// Parent component with multiple original images (function-based)
function ParentComponent() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  const imageSrcs = [
    'https://via.placeholder.com/200/ff6347',
    'https://via.placeholder.com/200/4682b4',
    'https://via.placeholder.com/200/32cd32',
  ];

  const handleMouseEnter = (src: string) => {
    setHoveredImage(src);
  };

  const handleMouseLeave = () => {
    setHoveredImage(null);
  };

  return (
    <div className="App">
      <h1 className="text-center text-2xl font-bold mb-6">
        Hover to Project Images
      </h1>

      {/* Render original images */}
      <div className="flex justify-around mb-8">
        {imageSrcs.map((imageSrc, index) => (
          <ImageHoverProject
            key={index}
            imageSrc={imageSrc}
            onHover={handleMouseEnter}
            onLeave={handleMouseLeave}
          />
        ))}
      </div>

      {/* Fixed div to display hovered image */}
      {hoveredImage && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
          <img
            src={hoveredImage}
            alt="Projected"
            className="w-72 h-72 border-2 border-gray-300 shadow-lg"
          />
        </div>
      )}
    </div>
  );
}

export default ParentComponent;
