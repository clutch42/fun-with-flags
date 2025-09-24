import React from 'react';
import { motion } from 'framer-motion';

interface ScoreDisplayProps {
  currentQuestion: number;
  totalQuestions: number;
  score: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ currentQuestion, totalQuestions, score }) => {
  return (
    <motion.div
      className="flex flex-col sm:flex-row justify-between items-center gap-2 p-2 md:p-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg shadow-xl"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center sm:text-left">
        <p className="text-base md:text-lg lg:text-xl font-semibold">
          Question <span className="text-yellow-300">{currentQuestion}</span> of {totalQuestions}
        </p>
      </div>
      <div className="text-center sm:text-right">
        <p className="text-base md:text-lg lg:text-xl font-semibold">
          Score: <span className="text-yellow-300">{score}</span>
        </p>
      </div>
    </motion.div>
  );
};

export default ScoreDisplay;