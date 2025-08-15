
import React from 'react';
import { Coordinates } from '../types';
import { GRID_SIZE } from '../constants';

interface GameBoardProps {
  snake: Coordinates[];
  food: Coordinates;
  gridSize: number;
}

export const GameBoard: React.FC<GameBoardProps> = ({ snake, food, gridSize }) => {
  const cells = Array.from({ length: gridSize * gridSize });

  const isSnake = (x: number, y: number): boolean => {
    return snake.some(segment => segment.x === x && segment.y === y);
  };
  
  const isSnakeHead = (x: number, y: number): boolean => {
    return snake[0].x === x && snake[0].y === y;
  }

  const isFood = (x: number, y: number): boolean => {
    return food.x === x && food.y === y;
  };

  return (
    <div 
      className="grid bg-black" 
      style={{
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        width: `${gridSize * 20}px`,
        height: `${gridSize * 20}px`,
      }}
    >
      {cells.map((_, index) => {
        const x = index % gridSize;
        const y = Math.floor(index / gridSize);
        
        let cellClass = 'w-5 h-5 bg-gray-900/50';
        if (isSnake(x, y)) {
            if (isSnakeHead(x, y)) {
                cellClass = 'w-5 h-5 bg-green-400 rounded-sm';
            } else {
                cellClass = 'w-5 h-5 bg-green-500 rounded-sm';
            }
        } else if (isFood(x, y)) {
          cellClass = 'w-5 h-5 bg-red-500 rounded-full animate-pulse';
        }

        return <div key={index} className={cellClass}></div>;
      })}
    </div>
  );
};
