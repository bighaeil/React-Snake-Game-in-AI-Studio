
import React from 'react';
import { GRID_SIZE } from '../constants';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div
      className="flex flex-col items-center justify-center p-10"
      style={{
        width: `${GRID_SIZE * 20}px`,
        height: `${GRID_SIZE * 20}px`,
      }}
    >
      <h2 className="text-3xl font-bold text-green-400 mb-6">Ready to Play?</h2>
      <button
        onClick={onStart}
        className="px-6 py-3 bg-green-500 text-gray-900 font-bold text-lg rounded-lg shadow-lg hover:bg-green-400 transition-colors duration-200 transform hover:scale-105"
      >
        Start Game
      </button>
    </div>
  );
};
