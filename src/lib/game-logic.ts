import type { GameChoice, GameResult } from '@/types/game'
import { GAME_RULES } from '@/types/game'

export function determineWinner(
  playerChoice: GameChoice,
  computerChoice: GameChoice
): GameResult {
  if (playerChoice === computerChoice) {
    return 'draw'
  }

  if (GAME_RULES[playerChoice].includes(computerChoice)) {
    return 'win'
  }

  return 'lose'
}

export function determineWinner1(
  playerChoice: GameChoice,
  computerChoice: GameChoice
): GameResult {
  if (!GAME_RULES[playerChoice]) {
    console.error('Invalid player choice:', playerChoice)
    return 'draw' // fallback
  }

  if (playerChoice === computerChoice) return 'draw'

  return GAME_RULES[playerChoice].includes(computerChoice) ? 'win' : 'lose'
}

export function getComputerChoice(choices: GameChoice[]): GameChoice {
  return choices[Math.floor(Math.random() * choices.length)]
}

export function getComputerChoice1(
  choices: GameChoice[],
  randomFn: () => number = Math.random
): GameChoice {
  return choices[Math.floor(randomFn() * choices.length)]
}

// getComputerChoice1(['rock', 'paper', 'scissors'], () => 0.99) // always last item
// ✅ Same runtime behavior, but now testable.
