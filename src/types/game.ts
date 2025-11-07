export type GameChoice = 'rock' | 'paper' | 'scissors' | 'lizard' | 'spock'

export type GameResult = 'win' | 'lose' | 'draw'

export type GameMode = 'classic' | 'bonus'

export interface GameState {
  playerChoice: GameChoice | null
  computerChoice: GameChoice | null
  result: GameResult | null
  score: number
  gameMode: GameMode
  isPlaying: boolean
}

export interface GameRules {
  [key: string]: GameChoice[]
}

export const CLASSIC_CHOICES: GameChoice[] = ['rock', 'paper', 'scissors']
export const BONUS_CHOICES: GameChoice[] = [
  'rock',
  'paper',
  'scissors',
  'lizard',
  'spock',
]

export const GAME_RULES: GameRules = {
  rock: ['scissors', 'lizard'],
  paper: ['rock', 'spock'],
  scissors: ['paper', 'lizard'],
  lizard: ['spock', 'paper'],
  spock: ['scissors', 'rock'],
}
