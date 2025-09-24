import React from 'react';
import { motion } from 'framer-motion';

interface AnswerOptionsProps {
  options: string[];
  correctAnswer: string;
  onAnswer: (answer: string) => void;
  showAnswer: boolean;
  selectedAnswer: string | null;
  disabled: boolean;
}

const AnswerOptions: React.FC<AnswerOptionsProps> = ({
  options,
  correctAnswer,
  onAnswer,
  showAnswer,
  selectedAnswer,
  disabled
}) => {
  const getButtonClass = (option: string) => {
    const baseClass = "w-full p-3 sm:p-4 md:p-5 lg:p-6 text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold rounded-xl transition-all duration-300 border-2";

    if (!showAnswer && !selectedAnswer) {
      return `${baseClass} bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-700 hover:from-blue-600 hover:to-blue-700 hover:scale-105 active:scale-95`;
    }

    if (showAnswer) {
      if (option === correctAnswer) {
        return `${baseClass} bg-gradient-to-r from-green-500 to-green-600 text-white border-green-700 animate-pulse`;
      }
      if (option === selectedAnswer && option !== correctAnswer) {
        return `${baseClass} bg-gradient-to-r from-red-500 to-red-600 text-white border-red-700`;
      }
      return `${baseClass} bg-gray-300 text-gray-600 border-gray-400`;
    }

    if (selectedAnswer === option) {
      return `${baseClass} bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-yellow-700`;
    }

    return `${baseClass} bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-700 hover:from-blue-600 hover:to-blue-700`;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 lg:gap-4 p-2">
      {options.map((option, index) => (
        <motion.button
          key={option}
          className={getButtonClass(option)}
          onClick={() => !disabled && onAnswer(option)}
          disabled={disabled}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          whileHover={!disabled ? { scale: 1.02 } : {}}
          whileTap={!disabled ? { scale: 0.98 } : {}}
        >
          <span className="drop-shadow-lg">{option}</span>
        </motion.button>
      ))}
    </div>
  );
};

export default AnswerOptions;