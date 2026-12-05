import { expect } from "chai";
import toNumber from "../src/toNumber.js";

describe("toNumber - unit tests for the toNumber function", () => {
  it("returns number when given number", () => {
    expect(toNumber(3.4)).to.equal(3.4);
  });

  it("returns number when given binary number", () => {
    expect(toNumber("0b101")).to.equal(5);
  });

  it("returns number when given octal", () => {
    expect(toNumber("0o17")).to.equal(15);
  });

  it("returns number when given string with whitespaces", () => {
    expect(toNumber("  45 ")).to.equal(45);
  });

  it("returns number when given boolean (true)", () => {
    expect(toNumber(true)).to.equal(1);
  });

  it("returns number when given boolean (false)", () => {
    expect(toNumber(false)).to.equal(0);
  });

  it("returns number when given null", () => {
    expect(toNumber(null)).to.equal(0);
  });

  it("returns NaN for invalid hexadecimal input", () => {
    expect(toNumber("-0x123")).to.be.NaN;
  });

  it("returns NaN when given invalid string", () => {
    expect(toNumber("hello")).to.be.NaN;
  });

  it("returns number when given empty string", () => {
    expect(toNumber("")).to.equal(0);
  });

  it("returns NaN when given symbol", () => {
    expect(toNumber(Symbol("symbol"))).to.be.NaN;
  });

  it("returns number when given object with valueof()", () => {
    const product = {
      name: "oat",
      category: "food",
      price: 5.67,
      valueOf() {
        return this.price;
      },
    };
    expect(toNumber(product)).to.equal(5.67);
  });

  it("returns NaN when handles object whose valueOf is not a function", () => {
    const product = {
      name: "oat",
      category: "food",
      valueOf: 5.67,
    };

    expect(toNumber(product)).to.be.NaN;
  });

  it("returns 0 from object valueOf returning zero", () => {
    const product = {
      name: "oat",
      category: "food",
      valueOf() {
        return 0;
      },
    };

    expect(toNumber(product)).to.equal(0);
  });

  it("returns NaN when given object without valueof()", () => {
    const product = {
      name: "oat",
      category: "food",
      price: 5.67,
    };
    expect(toNumber(product)).to.be.NaN;
  });

  it("returns NaN when given undefined", () => {
    expect(toNumber(undefined)).to.be.NaN;
  });
});
