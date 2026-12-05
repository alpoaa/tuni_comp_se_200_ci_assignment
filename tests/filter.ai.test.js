import { expect } from 'chai';
import filter from '../src/filter.js';

describe('filter - AI-assisted tests', () => {
  describe('typical use', () => {
    it('returns elements for which the predicate is truthy', () => {
      expect(filter([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0)).to.deep.equal([2, 4, 6]);
    });

    it('filters an array of objects by property', () => {
      const users = [
        { user: 'barney', active: true },
        { user: 'fred', active: false },
      ];
      expect(filter(users, ({ active }) => active)).to.deep.equal([
        { user: 'barney', active: true },
      ]);
    });

    it('filters strings', () => {
      expect(filter(['apple', 'banana', 'avocado'], (s) => s.startsWith('a')))
        .to.deep.equal(['apple', 'avocado']);
    });

    it('preserves the original order', () => {
      expect(filter([5, 3, 9, 1, 7], (n) => n > 2)).to.deep.equal([5, 3, 9, 7]);
    });

    it('returns the same object references, not copies', () => {
      const a = { id: 1 };
      const b = { id: 2 };
      const result = filter([a, b], (o) => o.id === 2);
      expect(result[0]).to.equal(b);
    });

    it('passes value, index and array to the predicate', () => {
      const input = ['a', 'b', 'c'];
      const calls = [];
      filter(input, (value, index, array) => {
        calls.push([value, index, array]);
        return true;
      });
      expect(calls).to.have.lengthOf(3);
      calls.forEach(([value, index, array], i) => {
        expect(value).to.equal(input[i]);
        expect(index).to.equal(i);
        expect(array).to.equal(input);
      });
    });

    it('invokes the predicate once per element', () => {
      let count = 0;
      filter([1, 2, 3, 4], () => {
        count += 1;
        return false;
      });
      expect(count).to.equal(4);
    });
  });

  describe('boundary values', () => {
    it('returns an empty array for an empty input array', () => {
      expect(filter([], () => true)).to.deep.equal([]);
    });

    it('does not call the predicate for an empty array', () => {
      let called = false;
      filter([], () => {
        called = true;
        return true;
      });
      expect(called).to.equal(false);
    });

    it('handles a single-element array that matches', () => {
      expect(filter([1], () => true)).to.deep.equal([1]);
    });

    it('handles a single-element array that does not match', () => {
      expect(filter([1], () => false)).to.deep.equal([]);
    });

    it('returns all elements when all match', () => {
      expect(filter([1, 2, 3], () => true)).to.deep.equal([1, 2, 3]);
    });

    it('returns an empty array (without nested empty array) when nothing matches', () => {
      const result = filter([1, 2, 3], () => false);
      expect(result).to.deep.equal([]);
      expect(result).to.have.lengthOf(0);
    });

    it('includes the first and last elements when they match', () => {
      expect(filter([1, 2, 3, 4, 5], (n) => n === 1 || n === 5)).to.deep.equal([1, 5]);
    });

    it('handles a large array', () => {
      const big = Array.from({ length: 10000 }, (_, i) => i);
      const result = filter(big, (n) => n % 2 === 0);
      expect(result).to.have.lengthOf(5000);
      expect(result[0]).to.equal(0);
      expect(result[4999]).to.equal(9998);
    });
  });

  describe('edge cases', () => {
    it('returns a new array and does not mutate the input', () => {
      const input = [1, 2, 3, 4];
      const copy = [...input];
      const result = filter(input, (n) => n > 2);
      expect(result).to.not.equal(input);
      expect(input).to.deep.equal(copy);
    });

    it('returns a new array even when all elements match', () => {
      const input = [1, 2, 3];
      const result = filter(input, () => true);
      expect(result).to.deep.equal(input);
      expect(result).to.not.equal(input);
    });

    it('treats truthy non-boolean predicate results as a match', () => {
      expect(filter([1, 2, 3], (n) => n)).to.deep.equal([1, 2, 3]);
      expect(filter([1, 2, 3], () => 'yes')).to.deep.equal([1, 2, 3]);
      expect(filter([1, 2], () => ({}))).to.deep.equal([1, 2]);
      expect(filter([1, 2], () => [])).to.deep.equal([1, 2]);
    });

    it('treats falsy non-boolean predicate results as a non-match', () => {
      expect(filter([1, 2, 3], () => 0)).to.deep.equal([]);
      expect(filter([1, 2, 3], () => '')).to.deep.equal([]);
      expect(filter([1, 2, 3], () => null)).to.deep.equal([]);
      expect(filter([1, 2, 3], () => undefined)).to.deep.equal([]);
      expect(filter([1, 2, 3], () => NaN)).to.deep.equal([]);
    });

    it('can filter out falsy values using identity', () => {
      expect(filter([0, 1, false, 2, '', 3, null, undefined, NaN], (v) => v))
        .to.deep.equal([1, 2, 3]);
    });

    it('keeps falsy elements when the predicate matches them', () => {
      const result = filter([0, 1, null, undefined, '', false], (v) => !v);
      expect(result).to.have.lengthOf(5);
      expect(result[0]).to.equal(0);
      expect(result[1]).to.equal(null);
      expect(result[2]).to.equal(undefined);
      expect(result[3]).to.equal('');
      expect(result[4]).to.equal(false);
    });

    it('handles duplicate values', () => {
      expect(filter([1, 1, 2, 2, 3, 3], (n) => n === 2)).to.deep.equal([2, 2]);
    });

    it('handles nested arrays as elements', () => {
      expect(filter([[1], [], [2, 3]], (a) => a.length > 0)).to.deep.equal([[1], [2, 3]]);
    });

    it('handles sparse arrays by visiting holes as undefined', () => {
      const sparse = [1, , 3]; // eslint-disable-line no-sparse-arrays
      expect(filter(sparse, (v) => v === undefined)).to.deep.equal([undefined]);
      expect(filter(sparse, (v) => v !== undefined)).to.deep.equal([1, 3]);
    });

    it('works with array-like objects', () => {
      const arrayLike = { 0: 'a', 1: 'b', 2: 'c', length: 3 };
      expect(filter(arrayLike, (v) => v !== 'b')).to.deep.equal(['a', 'c']);
    });

    it('works with strings as array-like input', () => {
      expect(filter('abcabc', (c) => c === 'a')).to.deep.equal(['a', 'a']);
    });

    it('only iterates up to the length captured at the start', () => {
      const input = [1, 2, 3];
      const result = filter(input, (v) => {
        if (input.length < 6) input.push(v + 10);
        return true;
      });
      expect(result).to.deep.equal([1, 2, 3]);
    });

    it('supports a predicate that uses the index', () => {
      expect(filter(['a', 'b', 'c', 'd'], (_, i) => i % 2 === 1)).to.deep.equal(['b', 'd']);
    });
  });

  describe('invalid input', () => {
    it('returns an empty array for null', () => {
      expect(filter(null, () => true)).to.deep.equal([]);
    });

    it('returns an empty array for undefined', () => {
      expect(filter(undefined, () => true)).to.deep.equal([]);
    });

    it('returns an empty array when called with no arguments', () => {
      expect(filter()).to.deep.equal([]);
    });

    it('returns an empty array for a number', () => {
      expect(filter(123, () => true)).to.deep.equal([]);
    });

    it('returns an empty array for a boolean', () => {
      expect(filter(true, () => true)).to.deep.equal([]);
    });

    it('returns an empty array for a plain object without length', () => {
      expect(filter({ a: 1, b: 2 }, () => true)).to.deep.equal([]);
    });

    it('returns an empty array for an object with length 0', () => {
      expect(filter({ length: 0 }, () => true)).to.deep.equal([]);
    });

    it('does not call the predicate for null or undefined input', () => {
      let called = false;
      const predicate = () => {
        called = true;
        return true;
      };
      filter(null, predicate);
      filter(undefined, predicate);
      expect(called).to.equal(false);
    });

    it('throws a TypeError when the predicate is undefined and the array is non-empty', () => {
      expect(() => filter([1, 2, 3])).to.throw(TypeError);
    });

    it('throws a TypeError when the predicate is null and the array is non-empty', () => {
      expect(() => filter([1, 2, 3], null)).to.throw(TypeError);
    });

    it('throws a TypeError when the predicate is not a function', () => {
      expect(() => filter([1, 2, 3], 'not a function')).to.throw(TypeError);
      expect(() => filter([1, 2, 3], 42)).to.throw(TypeError);
      expect(() => filter([1, 2, 3], {})).to.throw(TypeError);
    });

    it('does not throw for an invalid predicate when the array is empty', () => {
      expect(() => filter([], null)).to.not.throw();
      expect(filter([], null)).to.deep.equal([]);
    });

    it('propagates errors thrown by the predicate', () => {
      expect(() => filter([1, 2, 3], () => {
        throw new Error('boom');
      })).to.throw(Error, 'boom');
    });
  });
});
