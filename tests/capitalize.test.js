import { expect } from "chai";
import capitalize from "../src/capitalize.js";

describe("capitalize - unit tests for the capitalize function", () => {
  it("converts an uppercase product name to capitalized format", () => {
    expect(capitalize("OATMEAL")).to.equal("Oatmeal");
  });

  it("converts a lowercase product name to capitalized format", () => {
    expect(capitalize("oatmeal")).to.equal("Oatmeal");
  });

  it("converts a mixed-case product name to capitalized format", () => {
    expect(capitalize("oAtMeAl")).to.equal("Oatmeal");
  });

  it("converts the first word of a product title to capitalized format", () => {
    expect(capitalize("organic oatmeal")).to.equal("Organic oatmeal");
  });

  it("returns an empty string when given an empty product name", () => {
    expect(capitalize("")).to.equal("");
  });

  it("converts a number to string format without changes", () => {
    expect(capitalize(12345)).to.equal("12345");
  });
});
