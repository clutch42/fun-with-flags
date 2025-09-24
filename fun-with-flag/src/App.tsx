import React from 'react';
import { motion } from 'framer-motion';
import FlagDisplay from './components/FlagDisplay';
import AnswerOptions from './components/AnswerOptions';
import Timer from './components/Timer';
import ScoreDisplay from './components/ScoreDisplay';
import InstallPrompt from './components/InstallPrompt';
import { useGameLogic } from './hooks/useGameLogic';
import './App.css';

function App() {
  const {
    currentCountry,
    options,
    score,
    currentQuestion,
    totalQuestions,
    selectedAnswer,
    showAnswer,
    timeLeft,
    totalTime,
    handleAnswer,
    isShowingAnswer,
  } = useGameLogic();

  return (
    <div className="h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 flex flex-col overflow-hidden">
      <div className="w-full h-full px-2 py-2 flex flex-col">
        <motion.h1
          className="text-2xl md:text-4xl lg:text-6xl font-bold text-center text-white mb-2"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Fun with Flags
        </motion.h1>

        <div className="mb-2">
          <ScoreDisplay
            currentQuestion={currentQuestion}
            totalQuestions={totalQuestions}
            score={score}
          />
        </div>

        <div className="mb-2">
          <Timer
            timeLeft={timeLeft}
            totalTime={totalTime}
            isShowingAnswer={isShowingAnswer}
          />
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-shrink-0 mb-2">
            <FlagDisplay
              flagUrl={currentCountry.flagUrl}
              countryName={currentCountry.name}
            />
          </div>

          <div className="flex-1 min-h-0 overflow-auto">
            <AnswerOptions
              options={options}
              correctAnswer={currentCountry.name}
              onAnswer={handleAnswer}
              showAnswer={showAnswer}
              selectedAnswer={selectedAnswer}
              disabled={showAnswer || selectedAnswer !== null}
            />
          </div>
        </div>

        {showAnswer && (
          <motion.div
            className="text-center py-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-2xl md:text-3xl lg:text-5xl font-bold text-white">
              {currentCountry.name}
            </p>
          </motion.div>
        )}
      </div>

      {/* PWA Install Prompt */}
      <InstallPrompt />
    </div>
  );
}

export default App;
