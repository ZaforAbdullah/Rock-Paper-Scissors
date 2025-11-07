import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getRandomChoice<T>(choices: T[]): T {
  return choices[Math.floor(Math.random() * choices.length)]
}
