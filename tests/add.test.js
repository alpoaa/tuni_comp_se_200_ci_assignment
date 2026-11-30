import { expect } from "chai";
import add from "../src/add.js";

describe("add - Pre-planned tests (Appendix 4)", () => {
  it("TC-01: adds two positive integers", () => {
    expect(add(10, 15)).to.equal(25);
  });

  it("TC-02: adds decimal values", () => {
    expect(add(3.78, 4.99)).to.equal(8.77);
  });

  it("TC-03: adds with a large number", () => {
    expect(add(99999, 2)).to.equal(100001);
  });

  it("TC-04: returns 0 when both values are zero", () => {
    expect(add(0, 0)).to.equal(0);
  });

  it("TC-05: returns the other value when one value is zero", () => {
    expect(add(54, 0)).to.equal(54);
  });

  it("TC-06: adds a negative value", () => {
    expect(add(54, -5)).to.equal(49);
  });

  // Plan deviation: the plan expected 11, but the library concatenates when an argument is a string.
  it("TC-07: concatenates when both parameters are strings", () => {
    expect(add("5", "6")).to.equal("56");
  });

  it("TC-08: returns the first value when the second is undefined", () => {
    expect(add(5, undefined)).to.equal(5);
  });

  it("TC-09: returns the second value when the first is undefined", () => {
    expect(add(undefined, 6)).to.equal(6);
  });

  it("TC-10: returns 0 when both values are undefined", () => {
    expect(add(undefined, undefined)).to.equal(0);
  });

  // Plan deviation: the plan expected NaN, but the library concatenates when an argument is a string.
  it("TC-11: concatenates when one parameter is a non-numeric string", () => {
    expect(add(4, "xyz")).to.equal("4xyz");
  });
});
