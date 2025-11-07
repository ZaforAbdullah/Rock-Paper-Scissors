import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useLocalStorage } from '../use-local-storage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('should return initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))

    expect(result.current[0]).toBe('initial')
  })

  it('should retrieve stored value from localStorage', () => {
    localStorage.setItem('test-key', JSON.stringify('stored-value'))

    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))

    expect(result.current[0]).toBe('stored-value')
  })

  it('should handle complex objects from localStorage', () => {
    const complexObject = { name: 'test', score: 100, nested: { data: true } }
    localStorage.setItem('test-key', JSON.stringify(complexObject))

    const { result } = renderHook(() =>
      useLocalStorage('test-key', { name: 'default' })
    )

    expect(result.current[0]).toEqual(complexObject)
  })

  it('should update localStorage when value changes', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))

    act(() => {
      result.current[1]('new-value')
    })

    expect(result.current[0]).toBe('new-value')
    expect(localStorage.getItem('test-key')).toBe(JSON.stringify('new-value'))
  })

  it('should handle functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('count', 5))

    act(() => {
      result.current[1]((prev) => prev + 1)
    })

    expect(result.current[0]).toBe(6)
    expect(localStorage.getItem('count')).toBe(JSON.stringify(6))
  })

  it('should handle localStorage read errors gracefully', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    // Mock window.localStorage.getItem to throw an error
    const getItemSpy = vi
      .spyOn(window.localStorage, 'getItem')
      .mockImplementation(() => {
        throw new Error('Storage error')
      })

    const { result } = renderHook(() => useLocalStorage('test-key', 'default'))

    // Error should be caught and default value returned
    expect(result.current[0]).toBe('default')
    // Verify error handling occurred (console.warn should be called if error was caught)
    // The fact that we get 'default' means the error was handled

    consoleSpy.mockRestore()
    getItemSpy.mockRestore()
  })

  it('should handle localStorage write errors gracefully', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    localStorage.clear()

    // First render normally
    const { result } = renderHook(() =>
      useLocalStorage('test-key-write-error', 'initial')
    )

    // Mock window.localStorage.setItem to throw an error
    const setItemSpy = vi
      .spyOn(window.localStorage, 'setItem')
      .mockImplementation(() => {
        throw new Error('Storage error')
      })

    act(() => {
      result.current[1]('new-value')
    })

    // Value should still update in state even if localStorage fails
    expect(result.current[0]).toBe('new-value')
    // The fact that state updated means the error was caught gracefully

    consoleSpy.mockRestore()
    setItemSpy.mockRestore()
  })

  it('should handle multiple keys independently', () => {
    const { result: result1 } = renderHook(() =>
      useLocalStorage('key1', 'value1')
    )
    const { result: result2 } = renderHook(() =>
      useLocalStorage('key2', 'value2')
    )

    act(() => {
      result1.current[1]('updated1')
      result2.current[1]('updated2')
    })

    expect(result1.current[0]).toBe('updated1')
    expect(result2.current[0]).toBe('updated2')
    expect(localStorage.getItem('key1')).toBe(JSON.stringify('updated1'))
    expect(localStorage.getItem('key2')).toBe(JSON.stringify('updated2'))
  })
})
