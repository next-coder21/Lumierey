import { useState } from 'react';
import { motion } from 'framer-motion';
import './ImageGallery.css'

const ImageGallery = ({ images }: { images: string[] }) => {
  const [mainImage, setMainImage] = useState(images[0]);
  const [zoomVisible, setZoomVisible] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnail Strip */}
      <div className="flex md:flex-col gap-2 overflow-x-auto py-2 md:py-0 md:overflow-y-auto">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setMainImage(img)}
            className={`flex-shrink-0 w-16 h-16 border-2 rounded-lg overflow-hidden transition-all
              ${mainImage === img ? 'border-blue-500' : 'border-gray-200'}`}
          >
            <img 
              src={img} 
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image Container */}
      <div className="flex-1 relative">
        <div 
          className="relative pt-[100%] bg-gray-50 rounded-xl overflow-hidden cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setZoomVisible(true)}
          onMouseLeave={() => setZoomVisible(false)}
        >
          <motion.img
            src={mainImage}
            alt="Main product"
            className="absolute top-0 left-0 w-full h-full object-contain p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Zoom Effect */}
          {zoomVisible && (
            <motion.div
              className="absolute inset-0 bg-no-repeat bg-[length:200%] pointer-events-none"
              style={{
                backgroundImage: `url(${mainImage})`,
                backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </div>

        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white text-sm px-2 py-1 rounded">
          {images.findIndex(img => img === mainImage) + 1}/{images.length}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;