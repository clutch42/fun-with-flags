# Fun with Flags - Claude Memory File

## Project Overview
Fun with Flags is an interactive React-based flag quiz game that tests players' knowledge of world country flags. The game presents flag images and challenges users to identify the correct country from multiple-choice options.

## Tech Stack
- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **Animations**: Framer Motion for smooth UI transitions
- **Build Tool**: Create React App with React Scripts
- **Testing**: Jest and React Testing Library

## Key Project Structure
```
fun-with-flag/
├── src/
│   ├── App.tsx                 # Main app component
│   ├── hooks/
│   │   └── useGameLogic.ts     # Core game logic hook
│   ├── components/
│   │   ├── FlagDisplay.tsx     # Flag image display
│   │   ├── AnswerOptions.tsx   # Multiple choice buttons
│   │   ├── Timer.tsx           # Countdown timer
│   │   └── ScoreDisplay.tsx    # Score and question counter
│   └── data/
│       └── countries.ts        # Country data with 110 countries
├── package.json
└── tailwind.config.js
```

## Game Mechanics
- **Quiz Format**: 20 questions per round, cycles back to start after completion
- **Timing**: 12 seconds to answer, 3 seconds to show correct answer
- **Scoring**: Tracks correct answers, resets after 20 questions
- **Countries**: 110 countries from around the world
- **Answer Options**: 4 choices per question (1 correct, 3 random incorrect)
- **Flag Images**: Sourced from flagcdn.com API (w320 resolution)

## Important Constants (useGameLogic.ts)
- `QUESTION_TIME = 12` seconds
- `ANSWER_DISPLAY_TIME = 3` seconds
- `TOTAL_QUESTIONS = 20`

## Key Features
- **No Repeat Questions**: Tracks used countries to avoid duplicates
- **Image Preloading**: Pre-fetches next flag for smooth transitions
- **Responsive Design**: Mobile-first, adapts to all screen sizes
- **Visual Feedback**: Color-coded answer states (green=correct, red=wrong, yellow=selected)
- **Keyboard Support**: Arrow keys for navigation
- **Auto-progression**: Automatically moves to next question

## Code Conventions
- TypeScript interfaces for all props and data structures
- Functional components with React hooks
- Tailwind CSS classes for styling
- Framer Motion for animations (initial/animate/transition patterns)
- Custom hook pattern for game logic separation

## Development Commands
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (not recommended)

## Current State
The game is fully functional with:
- ✅ Complete quiz gameplay loop
- ✅ Timer system with visual countdown
- ✅ Score tracking and display
- ✅ Responsive UI design
- ✅ Smooth animations
- ✅ Error handling for failed flag loads
- ✅ 110 country dataset

## Dependencies
- React 19.1.1 & React DOM
- TypeScript 4.9.5
- Framer Motion 12.23.19
- Tailwind CSS 3.4.17
- Testing Libraries (@testing-library/react, jest, etc.)

## Notes for Future Development
- The game resets score and cycles back to question 1 after 20 questions
- Flag URLs use flagcdn.com service - consider fallback if service is down
- Countries array contains name, code, and flagUrl for each country
- Game uses Set to track used countries and avoid repeats
- Timer automatically advances questions when time expires
- All animations use Framer Motion with consistent duration patterns

## File Locations for Quick Reference
- Main game logic: `src/hooks/useGameLogic.ts:47`
- Country data: `src/data/countries.ts:7`
- Timer component: `src/components/Timer.tsx`
- Answer validation: `src/hooks/useGameLogic.ts:98`