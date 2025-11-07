import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGame } from '../use-game'

describe('useGame', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('should initialize with default game state', () => {
    const { result } = renderHook(() => useGame())

    expect(result.current.gameState.score).toBe(0)
    expect(result.current.gameState.gameMode).toBe('classic')
    expect(result.current.gameState.isPlaying).toBe(false)
    expect(result.current.gameState.playerChoice).toBeNull()
    expect(result.current.gameState.computerChoice).toBeNull()
    expect(result.current.gameState.result).toBeNull()
  })

  it('should restore score from localStorage', () => {
    localStorage.setItem('rps-score', JSON.stringify(5))

    const { result } = renderHook(() => useGame())

    expect(result.current.gameState.score).toBe(5)
  })

  it('should restore game mode from localStorage', () => {
    localStorage.setItem('rps-game-mode', JSON.stringify('bonus'))

    const { result } = renderHook(() => useGame())

    expect(result.current.gameState.gameMode).toBe('bonus')
  })

  it('should play a round and update game state', () => {
    const { result } = renderHook(() => useGame())

    act(() => {
      result.current.playRound('rock')
    })

    expect(result.current.gameState.isPlaying).toBe(true)
    expect(result.current.gameState.playerChoice).toBe('rock')
    expect(result.current.gameState.computerChoice).toBeTruthy()
    expect(result.current.gameState.result).toBeTruthy()
    expect(['win', 'lose', 'draw']).toContain(result.current.gameState.result)
  })

  it('should update score based on game result', () => {
    localStorage.setItem('rps-score', JSON.stringify(0))
    const { result } = renderHook(() => useGame())

    const initialScore = result.current.gameState.score

    act(() => {
      result.current.playRound('rock')
    })

    // Score should change based on result (win increases, lose decreases, draw stays same)
    const newScore = result.current.gameState.score
    expect(newScore).toBeGreaterThanOrEqual(0)

    if (result.current.gameState.result === 'win') {
      expect(newScore).toBeGreaterThan(initialScore)
    } else if (result.current.gameState.result === 'lose') {
      expect(newScore).toBeLessThanOrEqual(initialScore)
    }
  })

  it('should not allow score to go below 0', () => {
    localStorage.setItem('rps-score', JSON.stringify(0))
    const { result } = renderHook(() => useGame())

    // Try multiple rounds that might lose
    for (let i = 0; i < 10; i++) {
      act(() => {
        result.current.playRound('rock')
      })
      act(() => {
        result.current.resetGame()
      })
      expect(result.current.gameState.score).toBeGreaterThanOrEqual(0)
    }
  })

  it('should reset game state on resetGame', () => {
    const { result } = renderHook(() => useGame())

    act(() => {
      result.current.playRound('rock')
    })

    expect(result.current.gameState.isPlaying).toBe(true)

    act(() => {
      result.current.resetGame()
    })

    expect(result.current.gameState.isPlaying).toBe(false)
    expect(result.current.gameState.playerChoice).toBeNull()
    expect(result.current.gameState.computerChoice).toBeNull()
    expect(result.current.gameState.result).toBeNull()
  })

  it('should switch game mode', () => {
    const { result } = renderHook(() => useGame())

    expect(result.current.gameState.gameMode).toBe('classic')

    act(() => {
      result.current.switchGameMode('bonus')
    })

    expect(result.current.gameState.gameMode).toBe('bonus')
    expect(result.current.gameState.isPlaying).toBe(false)
    expect(result.current.gameState.playerChoice).toBeNull()
  })

  it('should reset score', () => {
    localStorage.setItem('rps-score', JSON.stringify(10))
    const { result } = renderHook(() => useGame())

    expect(result.current.gameState.score).toBe(10)

    act(() => {
      result.current.resetScore()
    })

    expect(result.current.gameState.score).toBe(0)
    expect(localStorage.getItem('rps-score')).toBe(JSON.stringify(0))
  })

  it('should use bonus choices when in bonus mode', () => {
    const { result } = renderHook(() => useGame())

    act(() => {
      result.current.switchGameMode('bonus')
      result.current.playRound('spock')
    })

    // Should be able to play bonus mode choices
    expect(result.current.gameState.isPlaying).toBe(true)
    expect(result.current.gameState.playerChoice).toBe('spock')
  })
})
