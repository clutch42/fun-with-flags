import React from 'react';
import { motion } from 'framer-motion';

interface FlagDisplayProps {
  flagUrl: string;
  countryName: string;
}

const FlagDisplay: React.FC<FlagDisplayProps> = ({ flagUrl, countryName }) => {
  return (
    <motion.div
      className="flex justify-center items-center p-2"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-32 sm:h-40 md:h-48 lg:h-56 flex items-center justify-center">
        <motion.img
          src={flagUrl}
          alt="Country Flag"
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border-2 border-gray-200"
          style={{ display: 'block' }}
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onError={(e) => {
            console.error(`Failed to load flag for ${countryName}`);
          }}
        />
      </div>
    </motion.div>
  );
};

export default FlagDisplay;