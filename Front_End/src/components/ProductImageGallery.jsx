import React from "react";
import { motion } from "framer-motion";

const ProductImageGallery = ({ images }) => {
  const imageArray = typeof images === "string"
    ? images.split(',').map(url => url.trim())
    : images || [];

  const [selectedImage, setSelectedImage] = React.useState(imageArray[0]);

  return (
    <div className="flex flex-col items-center lg:flex-row">
      {/* Thumbnails */}
      <div className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
        {images.map((image, index) => (
          <motion.img
            key={index}
            src={image}
            alt={`Product ${index}`}
            onClick={() => setSelectedImage(image)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`w-16 h-16 object-cover border ${selectedImage === image ? "border-emerald-600" : "border-gray-300"
              } cursor-pointer hover:scale-110 transition-transform`}
          />
        ))}
      </div>

      {/* Main Image with Animation */}
      <div className="ml-4">
        <motion.img
          src={selectedImage}
          alt="Selected Product"
          key={selectedImage}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl object-contain rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default ProductImageGallery;
