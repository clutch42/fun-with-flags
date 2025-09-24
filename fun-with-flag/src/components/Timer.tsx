import React from 'react';
import { motion } from 'framer-motion';

interface TimerProps {
  timeLeft: number;
  totalTime: number;
  isShowingAnswer: boolean;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, totalTime, isShowingAnswer }) => {
  const progress = (timeLeft / totalTime) * 100;

  const getTimerColor = () => {
    if (isShowingAnswer) return 'bg-green-500';
    if (progress > 50) return 'bg-green-500';
    if (progress > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const formatTime = (seconds: number) => {
    return seconds.toString().padStart(2, '0');
  };

  if (isShowingAnswer) {
    return (
      <div className="w-full max-w-xs sm:max-w-md md:max-w-lg mx-auto px-2 h-6 md:h-8 lg:h-10 flex items-center justify-center">
        <motion.span
          className="text-lg md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg"
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          Answer!
        </motion.span>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-xs sm:max-w-md md:max-w-lg mx-auto px-2">
      <div className="bg-gray-300 rounded-full h-6 md:h-8 lg:h-10 overflow-hidden shadow-inner">
        <motion.div
          className={`h-full ${getTimerColor()} transition-colors duration-300`}
          initial={{ width: '100%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: 'linear' }}
        />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          className="text-lg md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg"
          key={timeLeft}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          00:{formatTime(timeLeft)}
        </motion.span>
      </div>
    </div>
  );
};

export default Timer;