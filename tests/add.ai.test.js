import { expect } from 'chai'
import add from '../src/add.js'

describe('add - AI-assisted tests', () => {
  describe('typical use', () => {
    it('adds two positive integers', () => {
      expect(add(6, 4)).to.equal(10)
    })

    it('adds two negative integers', () => {
      expect(add(-6, -4)).to.equal(-10)
    })

    it('adds a positive and a negative integer', () => {
      expect(add(6, -4)).to.equal(2)
      expect(add(-6, 4)).to.equal(-2)
    })

    it('adds decimal numbers', () => {
      expect(add(1.5, 2.25)).to.equal(3.75)
    })

    it('is commutative for numbers', () => {
      expect(add(3, 7)).to.equal(add(7, 3))
    })

    it('returns a number type for number inputs', () => {
      expect(add(2, 3)).to.be.a('number')
    })

    it('exposes a function with two parameters', () => {
      expect(add).to.be.a('function')
      expect(add.length).to.equal(2)
    })
  })

  describe('boundary values', () => {
    it('returns the other operand when adding zero', () => {
      expect(add(0, 5)).to.equal(5)
      expect(add(5, 0)).to.equal(5)
    })

    it('returns 0 when adding 0 and 0', () => {
      expect(add(0, 0)).to.equal(0)
    })

    it('returns 0 when adding a number and its negation', () => {
      expect(add(5, -5)).to.equal(0)
    })

    it('handles negative zero', () => {
      expect(Object.is(add(-0, -0), -0)).to.equal(true)
      expect(add(-0, 0)).to.equal(0)
    })

    it('handles Number.MAX_SAFE_INTEGER', () => {
      expect(add(Number.MAX_SAFE_INTEGER, 0)).to.equal(Number.MAX_SAFE_INTEGER)
      expect(add(Number.MAX_SAFE_INTEGER, -1)).to.equal(Number.MAX_SAFE_INTEGER - 1)
    })

    it('handles Number.MIN_SAFE_INTEGER', () => {
      expect(add(Number.MIN_SAFE_INTEGER, 0)).to.equal(Number.MIN_SAFE_INTEGER)
      expect(add(Number.MIN_SAFE_INTEGER, 1)).to.equal(Number.MIN_SAFE_INTEGER + 1)
    })

    it('overflows to Infinity beyond Number.MAX_VALUE', () => {
      expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).to.equal(Infinity)
    })

    it('overflows to -Infinity beyond -Number.MAX_VALUE', () => {
      expect(add(-Number.MAX_VALUE, -Number.MAX_VALUE)).to.equal(-Infinity)
    })

    it('handles Number.MIN_VALUE', () => {
      expect(add(Number.MIN_VALUE, Number.MIN_VALUE)).to.equal(Number.MIN_VALUE * 2)
    })

    it('handles Infinity', () => {
      expect(add(Infinity, 1)).to.equal(Infinity)
      expect(add(-Infinity, 1)).to.equal(-Infinity)
      expect(add(Infinity, Infinity)).to.equal(Infinity)
    })

    it('returns NaN for Infinity + -Infinity', () => {
      expect(add(Infinity, -Infinity)).to.be.NaN
    })

    it('exhibits floating point imprecision as native addition does', () => {
      expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-12)
      expect(add(0.1, 0.2)).to.equal(0.1 + 0.2)
    })
  })

  describe('edge cases: missing arguments', () => {
    it('returns 0 when called with no arguments', () => {
      expect(add()).to.equal(0)
    })

    it('returns 0 when both arguments are undefined', () => {
      expect(add(undefined, undefined)).to.equal(0)
    })

    it('returns the first argument when the second is omitted', () => {
      expect(add(5)).to.equal(5)
      expect(add(5, undefined)).to.equal(5)
      expect(add(-3.5)).to.equal(-3.5)
    })

    it('returns the second argument when the first is undefined', () => {
      expect(add(undefined, 7)).to.equal(7)
    })

    it('returns the lone argument unchanged without type coercion', () => {
      expect(add('5')).to.equal('5')
      expect(add(null)).to.equal(null)
      expect(add(true)).to.equal(true)
      const obj = {}
      expect(add(obj)).to.equal(obj)
      expect(add(undefined, obj)).to.equal(obj)
    })
  })

  describe('edge cases: string handling', () => {
    it('concatenates when both arguments are strings', () => {
      expect(add('1', '2')).to.equal('12')
      expect(add('foo', 'bar')).to.equal('foobar')
    })

    it('concatenates when only the first argument is a string', () => {
      expect(add('a', 1)).to.equal('a1')
    })

    it('concatenates when only the second argument is a string', () => {
      expect(add(1, 'a')).to.equal('1a')
    })

    it('does not treat numeric strings as numbers', () => {
      expect(add('1', 2)).to.equal('12')
      expect(add(1, '2')).to.equal('12')
    })

    it('handles empty strings', () => {
      expect(add('', '')).to.equal('')
      expect(add('', 5)).to.equal('5')
      expect(add(5, '')).to.equal('5')
    })

    it('preserves the sign of negative zero when concatenating', () => {
      expect(add(-0, 'a')).to.equal('-0a')
      expect(add('a', -0)).to.equal('a-0')
    })

    it('converts null and booleans to strings when concatenating', () => {
      expect(add('a', null)).to.equal('anull')
      expect(add(true, 'a')).to.equal('truea')
    })

    it('converts arrays to strings when concatenating', () => {
      expect(add([1, 2], 'a')).to.equal('1,2a')
      expect(add('a', [1, [2, 3]])).to.equal('a1,2,3')
    })

    it('converts symbols to strings when concatenating', () => {
      expect(add(Symbol('x'), 'a')).to.equal('Symbol(x)a')
    })
  })

  describe('invalid input', () => {
    it('treats null as 0 when added to a number', () => {
      expect(add(null, 5)).to.equal(5)
      expect(add(5, null)).to.equal(5)
    })

    it('returns 0 when both arguments are null', () => {
      expect(add(null, null)).to.equal(0)
    })

    it('returns null when null is paired with undefined', () => {
      expect(add(null, undefined)).to.equal(null)
      expect(add(undefined, null)).to.equal(null)
    })

    it('treats booleans as 1 and 0', () => {
      expect(add(true, 1)).to.equal(2)
      expect(add(false, 1)).to.equal(1)
      expect(add(true, true)).to.equal(2)
    })

    it('returns NaN when an argument is NaN', () => {
      expect(add(NaN, 1)).to.be.NaN
      expect(add(1, NaN)).to.be.NaN
      expect(add(NaN, NaN)).to.be.NaN
    })

    it('returns NaN for plain objects', () => {
      expect(add({}, 1)).to.be.NaN
      expect(add(1, {})).to.be.NaN
    })

    it('returns NaN for arrays with multiple elements', () => {
      expect(add([1, 2], 3)).to.be.NaN
    })

    it('coerces single-element numeric arrays to numbers', () => {
      expect(add([1], [2])).to.equal(3)
    })

    it('returns NaN for functions', () => {
      expect(add(() => 1, 1)).to.be.NaN
    })

    it('returns NaN for symbols combined with numbers', () => {
      expect(add(Symbol('x'), 1)).to.be.NaN
      expect(add(1, Symbol('x'))).to.be.NaN
    })

    it('coerces Date objects to their timestamps', () => {
      expect(add(new Date(5), 1)).to.equal(6)
    })

    it('throws a TypeError for BigInt combined with a number', () => {
      expect(() => add(1n, 1)).to.throw(TypeError)
    })

    it('does not throw for other invalid inputs', () => {
      expect(() => add({}, [])).to.not.throw()
      expect(() => add(null, undefined)).to.not.throw()
      expect(() => add(Symbol('x'), 1)).to.not.throw()
    })
  })
})
