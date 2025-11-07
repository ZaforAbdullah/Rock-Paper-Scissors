import { useState, useCallback } from 'react'
import type { GameState, GameChoice, GameMode } from '@/types/game'
import { CLASSIC_CHOICES, BONUS_CHOICES } from '@/types/game'
import { determineWinner, getComputerChoice } from '@/lib/game-logic'
import { useLocalStorage } from './use-local-storage'

export function useGame() {
  const [score, setScore] = useLocalStorage('rps-score', 0)
  const [gameMode, setGameMode] = useLocalStorage<GameMode>(
    'rps-game-mode',
    'classic'
  )

  const [gameState, setGameState] = useState<GameState>({
    playerChoice: null,
    computerChoice: null,
    result: null,
    score: score,
    gameMode: gameMode,
    isPlaying: false,
  })

  const playRound = useCallback(
    (playerChoice: GameChoice) => {
      const choices = gameMode === 'classic' ? CLASSIC_CHOICES : BONUS_CHOICES
      const computerChoice = getComputerChoice(choices)
      const result = determineWinner(playerChoice, computerChoice)

      let newScore = score
      if (result === 'win') {
        newScore = score + 1
      } else if (result === 'lose') {
        newScore = Math.max(0, score - 1)
      }

      setScore(newScore)

      setGameState({
        playerChoice,
        computerChoice,
        result,
        score: newScore,
        gameMode,
        isPlaying: true,
      })
    },
    [score, gameMode, setScore]
  )

  const resetGame = useCallback(() => {
    //
    setGameState((prev) => ({
      ...prev,
      playerChoice: null,
      computerChoice: null,
      result: null,
      isPlaying: false,
    }))
  }, [])

  const switchGameMode = useCallback(
    (mode: GameMode) => {
      setGameMode(mode)
      setGameState((prev) => ({
        ...prev,
        gameMode: mode,
        playerChoice: null,
        computerChoice: null,
        result: null,
        isPlaying: false,
      }))
    },
    [setGameMode]
  )

  const resetScore = useCallback(() => {
    setScore(0)
    setGameState((prev) => ({
      ...prev,
      score: 0,
    }))
  }, [setScore])

  return {
    gameState,
    playRound,
    resetGame,
    switchGameMode,
    resetScore,
  }
}
