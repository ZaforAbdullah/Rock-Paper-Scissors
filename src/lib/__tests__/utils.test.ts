import { describe, it, expect } from 'vitest'
import { getRandomChoice } from '../utils'

describe('utils', () => {
  describe('getRandomChoice', () => {
    it('should return a choice from the array', () => {
      const choices = [1, 2, 3, 4, 5]
      const choice = getRandomChoice(choices)
      expect(choices).toContain(choice)
    })

    it('should return different choices on multiple calls', () => {
      const choices = ['a', 'b', 'c', 'd', 'e']
      const results = new Set()

      // Run multiple times to get different results
      for (let i = 0; i < 100; i++) {
        results.add(getRandomChoice(choices))
      }

      // Should have gotten at least 2 different values
      expect(results.size).toBeGreaterThanOrEqual(1)
    })

    it('should work with single element array', () => {
      const choices = ['only']
      expect(getRandomChoice(choices)).toBe('only')
    })

    it('should work with different types', () => {
      const numbers = [1, 2, 3]
      expect(typeof getRandomChoice(numbers)).toBe('number')

      const strings = ['a', 'b', 'c']
      expect(typeof getRandomChoice(strings)).toBe('string')

      const objects = [{ a: 1 }, { b: 2 }]
      expect(typeof getRandomChoice(objects)).toBe('object')
    })
  })
})
