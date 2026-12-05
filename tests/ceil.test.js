import { expect } from "chai";
import ceil from "../src/ceil.js";

describe("ceil - unit tests for the ceil function", () => {
  it("rounds given quantity up to the nearest integer", () => {
    expect(ceil(2.003)).to.equal(3);
  });

  it("rounds a product price up to two decimal places", () => {
    expect(ceil(6.004, 2)).to.equal(6.01);
  });

  it("rounds inventory count up to the nearest hundred", () => {
    expect(ceil(6040, -2)).to.equal(6100);
  });

  it("returns the same product price when already rounded", () => {
    expect(ceil(19.99, 2)).to.equal(19.99);
  });

  it("returns the integer quantity unchanged", () => {
    expect(ceil(25)).to.equal(25);
  });

  it("returns 0 when given null", () => {
    expect(ceil(null)).to.equal(0);
  });

  it("returns NaN when given undefined", () => {
    expect(ceil(undefined)).to.be.NaN;
  });

  it("rounds number using default precision when precision is null", () => {
    expect(ceil(4.2, null)).to.equal(5);
  });

  it("returns NaN for invalid price string", () => {
    expect(ceil("price")).to.be.NaN;
  });

  it("handles the rounding of negative numbers", () => {
    expect(ceil(-4.6)).to.equal(-4);
  });

  it("converts numeric price string before rounding", () => {
    expect(ceil("19.001", 2)).to.equal(19.01);
  });
});
