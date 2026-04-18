import { DoSomeProblem } from './solution';
import { describe, it, expect } from '@jest/globals'

describe('SomeProblem', () => {
  it('should output expected value', () => {
    const str = DoSomeProblem('Hello')

    // Assert
    expect(str).toEqual( 'Hello');
  })
});