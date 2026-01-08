import fs from 'fs/promises';
import path from 'path';
import { Car } from './cars';

// Use process.cwd() to get the root directory
const dataFilePath = path.join(process.cwd(), 'src/data/cars.json');

// Helper to read the file
async function readData(): Promise<Car[]> {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array or initial data
    console.error("Error reading cars data:", error);
    return [];
  }
}

// Helper to write to the file
async function writeData(cars: Car[]): Promise<void> {
  await fs.writeFile(dataFilePath, JSON.stringify(cars, null, 2), 'utf8');
}

export async function getCars(): Promise<Car[]> {
  return await readData();
}

export async function getCarById(id: string): Promise<Car | undefined> {
  const cars = await readData();
  return cars.find((car) => car.id === id);
}

export async function saveCar(car: Car): Promise<void> {
  const cars = await readData();
  const index = cars.findIndex((c) => c.id === car.id);
  
  if (index >= 0) {
    // Update existing
    cars[index] = car;
  } else {
    // Add new (ensure ID is unique if not provided logic handled here? 
    // Usually ID generation happens before calling saveCar or inside if ID is missing)
    cars.push(car);
  }
  
  await writeData(cars);
}

export async function deleteCar(id: string): Promise<void> {
  const cars = await readData();
  const filteredCars = cars.filter((car) => car.id !== id);
  await writeData(filteredCars);
}
