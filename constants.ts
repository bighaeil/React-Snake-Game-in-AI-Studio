
import { Direction, Coordinates } from './types';

export const GRID_SIZE: number = 20;
export const CELL_SIZE: number = 20; // In pixels for rendering, useful if needed

export const INITIAL_SNAKE_POSITION: Coordinates[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

export const INITIAL_FOOD_POSITION: Coordinates = { x: 15, y: 15 };

export const INITIAL_DIRECTION: Direction = Direction.UP;

export const GAME_SPEED_START: number = 150; // Milliseconds
export const GAME_SPEED_INCREMENT: number = 5; // Milliseconds to reduce on eat
export const POINTS_PER_FOOD: number = 10;
