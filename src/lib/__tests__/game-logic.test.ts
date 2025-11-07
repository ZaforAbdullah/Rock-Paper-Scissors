import { describe, it, expect } from 'vitest'
import { determineWinner, getComputerChoice } from '../game-logic'
import { CLASSIC_CHOICES } from '@/types/game'

describe('game-logic', () => {
  describe('determineWinner', () => {
    it('should return draw when both choices are the same', () => {
      expect(determineWinner('rock', 'rock')).toBe('draw')
      expect(determineWinner('paper', 'paper')).toBe('draw')
      expect(determineWinner('scissors', 'scissors')).toBe('draw')
    })

    it('should determine winner correctly for rock', () => {
      expect(determineWinner('rock', 'scissors')).toBe('win')
      expect(determineWinner('rock', 'lizard')).toBe('win')
      expect(determineWinner('rock', 'paper')).toBe('lose')
      expect(determineWinner('rock', 'spock')).toBe('lose')
    })

    it('should determine winner correctly for paper', () => {
      expect(determineWinner('paper', 'rock')).toBe('win')
      expect(determineWinner('paper', 'spock')).toBe('win')
      expect(determineWinner('paper', 'scissors')).toBe('lose')
      expect(determineWinner('paper', 'lizard')).toBe('lose')
    })

    it('should determine winner correctly for scissors', () => {
      expect(determineWinner('scissors', 'paper')).toBe('win')
      expect(determineWinner('scissors', 'lizard')).toBe('win')
      expect(determineWinner('scissors', 'rock')).toBe('lose')
      expect(determineWinner('scissors', 'spock')).toBe('lose')
    })
  })

  describe('getComputerChoice', () => {
    it('should return a choice from the provided array', () => {
      const choice = getComputerChoice(CLASSIC_CHOICES)
      expect(CLASSIC_CHOICES).toContain(choice)
    })

    it('should always return a valid choice', () => {
      // Run multiple times to test randomness
      for (let i = 0; i < 10; i++) {
        const choice = getComputerChoice(CLASSIC_CHOICES)
        expect(CLASSIC_CHOICES).toContain(choice)
      }
    })
  })
})
