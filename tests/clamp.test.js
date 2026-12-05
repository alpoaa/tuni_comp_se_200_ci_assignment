import { expect } from "chai";
import clamp from "../src/clamp.js";

describe("clamp - unit tests for the clamp function", () => {
  it("returns the clamp number when it within range", () => {
    expect(clamp(3, -5, 5)).to.equal(3);
  });

  it("returns the lower bound when clamp number is below it", () => {
    expect(clamp(-10, -5, 5)).to.equal(-5);
  });

  it("returns the upper bound when clamp number exceeds it", () => {
    expect(clamp(10, -5, 5)).to.equal(5);
  });

  it("return the clamp number when it is equal to the lower bound", () => {
    expect(clamp(-5, -5, 5)).to.equal(-5);
  });

  it("return the clamp number when it is equal to the upper bound", () => {
    expect(clamp(5, -5, 5)).to.equal(5);
  });

  it("converts numeric string input to a number before clamping", () => {
    expect(clamp("10", -5, 5)).to.equal(5);
  });

  it("uses 0 lower bound when lower bound is NaN", () => {
    expect(clamp(3, NaN, 5)).to.equal(3);
  });

  it("uses 0 upper bound when lower bound is NaN", () => {
    expect(clamp(3, -5, NaN)).to.equal(0);
  });

  it("returns NaN when clamp number is NaN", () => {
    expect(clamp(NaN, -5, 5)).to.be.NaN;
  });

  it("returns bound number when upper and lower bounds are equal", () => {
    expect(clamp(5, 0, 0)).to.equal(0);
  });
});
