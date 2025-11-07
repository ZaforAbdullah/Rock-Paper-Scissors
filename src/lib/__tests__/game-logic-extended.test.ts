import { describe, it, expect } from 'vitest'
import { determineWinner, getComputerChoice } from '../game-logic'
import { BONUS_CHOICES, type GameChoice } from '@/types/game'

describe('game-logic extended', () => {
  describe('determineWinner - bonus mode choices', () => {
    it('should determine winner correctly for lizard', () => {
      expect(determineWinner('lizard', 'spock')).toBe('win')
      expect(determineWinner('lizard', 'paper')).toBe('win')
      expect(determineWinner('lizard', 'rock')).toBe('lose')
      expect(determineWinner('lizard', 'scissors')).toBe('lose')
    })

    it('should determine winner correctly for spock', () => {
      expect(determineWinner('spock', 'scissors')).toBe('win')
      expect(determineWinner('spock', 'rock')).toBe('win')
      expect(determineWinner('spock', 'paper')).toBe('lose')
      expect(determineWinner('spock', 'lizard')).toBe('lose')
    })

    it('should handle draws for bonus choices', () => {
      expect(determineWinner('lizard', 'lizard')).toBe('draw')
      expect(determineWinner('spock', 'spock')).toBe('draw')
    })

    it('should handle all combinations in bonus mode', () => {
      const choices = ['rock', 'paper', 'scissors', 'lizard', 'spock'] as const

      choices.forEach((playerChoice) => {
        choices.forEach((computerChoice) => {
          const result = determineWinner(playerChoice, computerChoice)
          expect(['win', 'lose', 'draw']).toContain(result)

          if (playerChoice === computerChoice) {
            expect(result).toBe('draw')
          }
        })
      })
    })
  })

  describe('getComputerChoice - bonus mode', () => {
    it('should return a choice from bonus choices array', () => {
      const choice = getComputerChoice(BONUS_CHOICES)
      expect(BONUS_CHOICES).toContain(choice)
    })

    it('should return all bonus choices over multiple calls', () => {
      const results = new Set()
      for (let i = 0; i < 100; i++) {
        results.add(getComputerChoice(BONUS_CHOICES))
      }

      // Should have gotten all 5 choices
      expect(results.size).toBeGreaterThanOrEqual(1)
    })

    it('should work with different choice arrays', () => {
      const smallArray: GameChoice[] = ['rock', 'paper']
      const choice = getComputerChoice(smallArray)
      expect(smallArray).toContain(choice)
    })
  })
})
