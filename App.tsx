
import React, { useState, useEffect, useCallback } from 'react';
import { GameBoard } from './components/GameBoard';
import { Scoreboard } from './components/Scoreboard';
import { StartScreen } from './components/StartScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { useInterval } from './hooks/useInterval';
import { Direction, Coordinates } from './types';
import {
  GRID_SIZE,
  INITIAL_SNAKE_POSITION,
  INITIAL_FOOD_POSITION,
  INITIAL_DIRECTION,
  GAME_SPEED_START,
  GAME_SPEED_INCREMENT,
  POINTS_PER_FOOD,
} from './constants';

const App: React.FC = () => {
  const [snake, setSnake] = useState<Coordinates[]>(INITIAL_SNAKE_POSITION);
  const [food, setFood] = useState<Coordinates>(INITIAL_FOOD_POSITION);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [speed, setSpeed] = useState<number | null>(null);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isGameStarted, setIsGameStarted] = useState<boolean>(false);

  const generateFood = useCallback((): Coordinates => {
    while (true) {
      const newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        return newFood;
      }
    }
  }, [snake]);
  
  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE_POSITION);
    setFood(generateFood());
    setDirection(INITIAL_DIRECTION);
    setSpeed(GAME_SPEED_START);
    setIsGameOver(false);
    setScore(0);
    setIsGameStarted(true);
  }, [generateFood]);

  const handleStartGame = () => {
    setIsGameStarted(true);
    resetGame();
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    switch (e.key) {
      case 'ArrowUp':
        if (direction !== Direction.DOWN) setDirection(Direction.UP);
        break;
      case 'ArrowDown':
        if (direction !== Direction.UP) setDirection(Direction.DOWN);
        break;
      case 'ArrowLeft':
        if (direction !== Direction.RIGHT) setDirection(Direction.LEFT);
        break;
      case 'ArrowRight':
        if (direction !== Direction.LEFT) setDirection(Direction.RIGHT);
        break;
    }
  }, [direction]);

  useEffect(() => {
    if (isGameStarted && !isGameOver) {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isGameStarted, isGameOver, handleKeyDown]);

  const gameTick = useCallback(() => {
    const newSnake = [...snake];
    const head = { ...newSnake[0] };

    switch (direction) {
      case Direction.UP: head.y -= 1; break;
      case Direction.DOWN: head.y += 1; break;
      case Direction.LEFT: head.x -= 1; break;
      case Direction.RIGHT: head.x += 1; break;
    }

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setIsGameOver(true);
      setSpeed(null);
      return;
    }

    // Self collision
    for (let i = 1; i < newSnake.length; i++) {
      if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
        setIsGameOver(true);
        setSpeed(null);
        return;
      }
    }
    
    newSnake.unshift(head);

    // Food consumption
    if (head.x === food.x && head.y === food.y) {
      setScore(prev => prev + POINTS_PER_FOOD);
      setFood(generateFood());
      if(speed && speed > 30) {
        setSpeed(prev => (prev ? prev - GAME_SPEED_INCREMENT : null));
      }
    } else {
      newSnake.pop();
    }
    
    setSnake(newSnake);
  }, [snake, direction, food, generateFood, speed]);
  
  useInterval(gameTick, speed);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 font-mono p-4">
      <h1 className="text-4xl md:text-6xl font-bold text-green-400 mb-2 tracking-wider">
        SNAKE
      </h1>
      <div className="relative bg-gray-800 border-4 border-green-500 rounded-lg shadow-2xl shadow-green-500/20">
        {!isGameStarted ? (
          <StartScreen onStart={handleStartGame} />
        ) : (
          <>
            <Scoreboard score={score} />
            <GameBoard snake={snake} food={food} gridSize={GRID_SIZE} />
            {isGameOver && <GameOverScreen score={score} onRestart={resetGame} />}
          </>
        )}
      </div>
       <p className="mt-6 text-gray-400 text-sm">Use Arrow Keys to Move</p>
    </div>
  );
};

export default App;
