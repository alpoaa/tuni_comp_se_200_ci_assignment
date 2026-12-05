import { expect } from "chai";
import toFinite from "../src/toFinite.js";

describe("toFinite - unit tests for the toFinite function", () => {
  it("returns a product price when given a valid number", () => {
    expect(toFinite(19.99)).to.equal(19.99);
  });

  it("returns a product price when given string to a number", () => {
    expect(toFinite("19.99")).to.equal(19.99);
  });

  it("returns zero for a missing product price (null)", () => {
    expect(toFinite(null)).to.equal(0);
  });

  it("returns zero for an undefined product price", () => {
    expect(toFinite(undefined)).to.equal(0);
  });

  it("returns zero for an empty optional price field", () => {
    expect(toFinite("")).to.equal(0);
  });

  it("returns zero for an invalid price string", () => {
    expect(toFinite("price")).to.equal(0);
  });

  it("returns zero for a false", () => {
    expect(toFinite(false)).to.equal(0);
  });

  it("returns zero when given NaN", () => {
    expect(toFinite(NaN)).to.equal(0);
  });

  it("preserves a quantity value of zero", () => {
    expect(toFinite(0)).to.equal(0);
  });

  it("converts positive infinity value to the maximum finite number", () => {
    expect(toFinite(Infinity)).to.equal(1.7976931348623157e308);
  });

  it("converts negative infinity value to the minimum finite number", () => {
    expect(toFinite(-Infinity)).to.equal(-1.7976931348623157e308);
  });

  it("returns a finite value for a very large number", () => {
    expect(toFinite("999999999")).to.equal(999999999);
  });
});
