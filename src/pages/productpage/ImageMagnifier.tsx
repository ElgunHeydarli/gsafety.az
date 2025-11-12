import React, { useState } from 'react';

interface ImageMagnifierProps {
  src: string;
  width?: number | string;
  height?: number | string;
  zoom?: number; // büyütme oranı (default: 2x)
}

const ImageMagnifier: React.FC<ImageMagnifierProps> = ({
  src,
  width = '100%',
  height = '100%',
  zoom = 1.5,
}) => {
  const [backgroundPosition, setBackgroundPosition] = useState('center');
  const [showMagnifier, setShowMagnifier] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { top, left, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setBackgroundPosition(`${x}% ${y}%`);
  };

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        cursor: 'zoom-in',
      }}
      onMouseEnter={() => setShowMagnifier(true)}
      onMouseLeave={() => setShowMagnifier(false)}
      onMouseMove={handleMouseMove}
    >
      <img
        src={src}
        alt="magnifier"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {showMagnifier && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${zoom * 100}% ${zoom * 100}%`,
            backgroundPosition,
          }}
        />
      )}
    </div>
  );
};

export default ImageMagnifier;
