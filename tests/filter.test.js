import { expect } from "chai";
import filter from "../src/filter.js";

describe("filter - Pre-planned tests (Appendix 5)", () => {
  it("TC-12: filters array elements based on a simple condition", () => {
    expect(filter([1, 2, 3, 4, 5], (value) => value > 3)).to.deep.equal([4, 5]);
  });

  it("TC-13: returns all elements when all satisfy the condition", () => {
    expect(filter([2, 4, 6], (value) => value % 2 === 0)).to.deep.equal([2, 4, 6]);
  });

  it("TC-14: returns an empty array when no elements satisfy the condition", () => {
    expect(filter([1, 3, 5], (value) => value % 2 === 0)).to.deep.equal([]);
  });

  it("TC-15: returns an empty array for an empty input array", () => {
    expect(filter([], (value) => value > 0)).to.deep.equal([]);
  });

  it("TC-16: filters objects using a property value", () => {
    const users = [
      { user: "mike", active: true },
      { user: "george", active: false },
    ];
    expect(filter(users, (value) => value.active)).to.deep.equal([
      { user: "mike", active: true },
    ]);
  });

  it("TC-17: returns an empty array for null input", () => {
    expect(filter(null, () => true)).to.deep.equal([]);
  });

  it("TC-18: returns an empty array for undefined input", () => {
    expect(filter(undefined, () => true)).to.deep.equal([]);
  });

  it("TC-19: filters string values", () => {
    expect(
      filter(["apple", "banana", "pear"], (value) => value.length > 5)
    ).to.deep.equal(["banana"]);
  });

  it("TC-20: passes the array index to the predicate", () => {
    expect(
      filter(["a", "b", "c", "d"], (value, index) => index % 2 === 0)
    ).to.deep.equal(["a", "c"]);
  });

  it("TC-21: filters boolean values", () => {
    expect(filter([true, false, true, false], (value) => value)).to.deep.equal([
      true,
      true,
    ]);
  });
});
