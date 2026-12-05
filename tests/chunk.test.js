import { expect } from "chai";
import chunk from "../src/chunk.js";

describe("chunk - unit tests for the chunk function", () => {
  it("splits products into chunks of size 2", () => {
    const products = ["Oatmeal", "Bread", "Milk", "Juice"];

    expect(chunk(products, 2)).to.deep.equal([
      ["Oatmeal", "Bread"],
      ["Milk", "Juice"],
    ]);
  });

  it("places remaining products into the final chunk", () => {
    const products = ["Oatmeal", "Bread", "Milk"];

    expect(chunk(products, 2)).to.deep.equal([["Oatmeal", "Bread"], ["Milk"]]);
  });

  it("returns a single chunk when chunk size exceeds product count", () => {
    const products = ["Oatmeal", "Bread"];

    expect(chunk(products, 10)).to.deep.equal([["Oatmeal", "Bread"]]);
  });

  it("returns an empty array for an empty product list", () => {
    expect(chunk([], 2)).to.deep.equal([]);
  });

  it("returns an empty array for null product list", () => {
    expect(chunk(null, 2)).to.deep.equal([]);
  });

  it("returns an empty array for undefined", () => {
    expect(chunk(undefined, 2)).to.deep.equal([]);
  });

  it("returns an empty array when chunk size is zero", () => {
    const products = ["Oatmeal", "Bread"];

    expect(chunk(products, 0)).to.deep.equal([]);
  });

  it("returns an empty array when chunk size is negative", () => {
    const products = ["Oatmeal", "Bread"];

    expect(chunk(products, -1)).to.deep.equal([]);
  });

  it("converts numeric string chunk size to integer", () => {
    const products = ["Oatmeal", "Bread", "Milk", "Juice"];

    expect(chunk(products, "2")).to.deep.equal([
      ["Oatmeal", "Bread"],
      ["Milk", "Juice"],
    ]);
  });

  it("creates single-item chunks when size is omitted", () => {
    const products = ["Oatmeal", "Bread"];

    expect(chunk(products)).to.deep.equal([["Oatmeal"], ["Bread"]]);
  });
});
