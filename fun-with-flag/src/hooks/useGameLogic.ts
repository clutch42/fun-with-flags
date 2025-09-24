import { useState, useEffect, useCallback, useRef } from 'react';
import { countries, Country } from '../data/countries';

interface GameState {
  currentCountry: Country;
  options: string[];
  score: number;
  currentQuestion: number;
  selectedAnswer: string | null;
  showAnswer: boolean;
  timeLeft: number;
}

const QUESTION_TIME = 12;
const ANSWER_DISPLAY_TIME = 3;
const TOTAL_QUESTIONS = 20;

function getRandomCountryFromList(usedCountries: Set<string>): Country {
  const availableCountries = countries.filter(
    country => !usedCountries.has(country.code)
  );

  if (availableCountries.length === 0) {
    return countries[Math.floor(Math.random() * countries.length)];
  }

  const country = availableCountries[Math.floor(Math.random() * availableCountries.length)];
  return country;
}

function generateOptionsForCountry(correctCountry: Country): string[] {
  const options = [correctCountry.name];
  const availableCountries = countries.filter(c => c.name !== correctCountry.name);

  while (options.length < 4) {
    const randomIndex = Math.floor(Math.random() * availableCountries.length);
    const randomCountry = availableCountries[randomIndex];

    if (!options.includes(randomCountry.name)) {
      options.push(randomCountry.name);
    }
  }

  return options.sort(() => Math.random() - 0.5);
}

export const useGameLogic = () => {
  const usedCountriesRef = useRef<Set<string>>(new Set());
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [gameState, setGameState] = useState<GameState>(() => {
    const initialCountry = getRandomCountryFromList(new Set());
    return {
      currentCountry: initialCountry,
      options: generateOptionsForCountry(initialCountry),
      score: 0,
      currentQuestion: 1,
      selectedAnswer: null,
      showAnswer: false,
      timeLeft: QUESTION_TIME,
    };
  });

  function getRandomCountry(): Country {
    const availableCountries = countries.filter(
      country => !usedCountriesRef.current.has(country.code)
    );

    if (availableCountries.length === 0) {
      usedCountriesRef.current.clear();
      return countries[Math.floor(Math.random() * countries.length)];
    }

    const country = availableCountries[Math.floor(Math.random() * availableCountries.length)];
    usedCountriesRef.current.add(country.code);
    return country;
  }


  const nextQuestion = useCallback(() => {
    const nextCountry = getRandomCountry();
    setGameState(prev => {
      const nextQuestionNum = prev.currentQuestion >= 20 ? 1 : prev.currentQuestion + 1;
      const nextScore = prev.currentQuestion >= 20 ? 0 : prev.score;

      return {
        currentCountry: nextCountry,
        options: generateOptionsForCountry(nextCountry),
        score: nextScore,
        currentQuestion: nextQuestionNum,
        selectedAnswer: null,
        showAnswer: false,
        timeLeft: QUESTION_TIME,
      };
    });
  }, []);

  const handleAnswer = useCallback((answer: string) => {
    if (gameState.selectedAnswer || gameState.showAnswer) return;

    const isCorrect = answer === gameState.currentCountry.name;

    setGameState(prev => ({
      ...prev,
      selectedAnswer: answer,
      score: isCorrect ? prev.score + 1 : prev.score,
      showAnswer: true,
      timeLeft: ANSWER_DISPLAY_TIME,
    }));
  }, [gameState.selectedAnswer, gameState.showAnswer, gameState.currentCountry.name]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      if (gameState.showAnswer) {
        nextQuestion();
      }
    } else if (event.key === 'ArrowLeft') {

    }
  }, [gameState.showAnswer, nextQuestion]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  useEffect(() => {
    const timer = setInterval(() => {
      setGameState(prev => {
        const newTimeLeft = prev.timeLeft - 1;

        if (newTimeLeft <= 0) {
          if (!prev.showAnswer) {
            return {
              ...prev,
              showAnswer: true,
              timeLeft: ANSWER_DISPLAY_TIME,
            };
          } else {
            const nextCountry = getRandomCountry();
            const nextQuestionNum = prev.currentQuestion >= 20 ? 1 : prev.currentQuestion + 1;
            const nextScore = prev.currentQuestion >= 20 ? 0 : prev.score;

            return {
              currentCountry: nextCountry,
              options: generateOptionsForCountry(nextCountry),
              score: nextScore,
              currentQuestion: nextQuestionNum,
              selectedAnswer: null,
              showAnswer: false,
              timeLeft: QUESTION_TIME,
            };
          }
        }

        return {
          ...prev,
          timeLeft: newTimeLeft,
        };
      });
    }, 1000);

    timerRef.current = timer;
    return () => clearInterval(timer);
  }, []);

  const preloadNextFlag = useCallback(() => {
    const nextCountry = countries[Math.floor(Math.random() * countries.length)];
    const img = new Image();
    img.src = nextCountry.flagUrl;
  }, []);

  useEffect(() => {
    preloadNextFlag();
  }, [gameState.currentQuestion, preloadNextFlag]);

  return {
    currentCountry: gameState.currentCountry,
    options: gameState.options,
    score: gameState.score,
    currentQuestion: gameState.currentQuestion,
    totalQuestions: TOTAL_QUESTIONS,
    selectedAnswer: gameState.selectedAnswer,
    showAnswer: gameState.showAnswer,
    timeLeft: gameState.timeLeft,
    totalTime: gameState.showAnswer ? ANSWER_DISPLAY_TIME : QUESTION_TIME,
    handleAnswer,
    isShowingAnswer: gameState.showAnswer,
  };
};