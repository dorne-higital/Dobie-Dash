import { describe, expect, it } from 'vitest'
import { DOG_NAMES, nameProblem, randomDogName } from '~/logic/names'

describe('dog names on the boards', () => {
  it('allows ordinary names', () => {
    for (const n of [
      'Dobie',
      'Sir Barks-a-Lot',
      "Odie's Dad",
      'Rex 2',
      'Zoë',
      'Mr. Biscuit',
      'Cocker',
      'Essex Boy',
      'Shitzu',
    ])
      expect(nameProblem(n), n).toBeNull()
  })
  it('blocks rude words, also hidden with numbers, symbols, spaces or repeats', () => {
    for (const n of ['shit', 'Sh1t Dog', 'b!tch', 'f u c k', 'fuuuuck', 'Dick', 'admin'])
      expect(nameProblem(n), n).toBe('word')
  })
  it('checks length and characters', () => {
    expect(nameProblem('  ')).toBe('empty')
    expect(nameProblem('A very long dog name indeed')).toBe('long')
    expect(nameProblem('<script>')).toBe('chars')
    expect(nameProblem('Dog🐶')).toBe('chars')
  })
})

describe('ready-made names for new players', () => {
  it('has 50 to 100 different names, each fine for the boards', () => {
    expect(DOG_NAMES.length).toBeGreaterThanOrEqual(50)
    expect(DOG_NAMES.length).toBeLessThanOrEqual(100)
    expect(new Set(DOG_NAMES).size).toBe(DOG_NAMES.length)
    for (const n of DOG_NAMES) expect(nameProblem(n), n).toBeNull()
  })
  it('picks from the list with the given randomness, and never repeats the one asked to skip', () => {
    expect(randomDogName(() => 0)).toBe(DOG_NAMES[0])
    expect(randomDogName(() => 0.9999)).toBe(DOG_NAMES[DOG_NAMES.length - 1])
    expect(randomDogName(() => 0, DOG_NAMES[0])).toBe(DOG_NAMES[1])
  })
})
