
import React from 'react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center">
      <h2 className="text-5xl font-bold text-red-500 mb-2">GAME OVER</h2>
      <p className="text-2xl text-white mb-6">Final Score: <span className="font-bold text-green-400">{score}</span></p>
      <button
        onClick={onRestart}
        className="px-6 py-3 bg-green-500 text-gray-900 font-bold text-lg rounded-lg shadow-lg hover:bg-green-400 transition-colors duration-200 transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};
