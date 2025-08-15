
import React from 'react';

interface ScoreboardProps {
  score: number;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ score }) => {
  return (
    <div className="absolute top-0 left-0 w-full p-4 bg-black/30 backdrop-blur-sm text-center">
      <p className="text-xl text-white font-bold tracking-widest">
        SCORE: <span className="text-green-400">{score}</span>
      </p>
    </div>
  );
};
