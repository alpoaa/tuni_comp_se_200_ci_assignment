import { expect } from "chai";
import isEmpty from "../src/isEmpty.js";

describe("isEmpty - unit tests for the isEmpty function", () => {
  it("returns true for an empty array'", () => {
    expect(isEmpty([])).to.equal(true);
  });

  it("returns false for non-empty array'", () => {
    expect(isEmpty([1, 2, 3])).to.equal(false);
  });

  it("returns true for an empty string'", () => {
    expect(isEmpty("")).to.equal(true);
  });

  it("returns false for non-empty string'", () => {
    expect(isEmpty("porridge")).to.equal(false);
  });

  it("returns true for an empty object'", () => {
    expect(isEmpty({})).to.equal(true);
  });

  it("returns false for non-empty object'", () => {
    expect(isEmpty({ price: 4.59 })).to.equal(false);
  });

  it("returns true for a number'", () => {
    expect(isEmpty(4.59)).to.equal(true);
  });

  it("returns true for null", () => {
    expect(isEmpty(null)).to.equal(true);
  });

  it("returns true for undefined", function () {
    expect(isEmpty(undefined)).to.equal(true);
  });

  it("returns true for an empty map", () => {
    expect(isEmpty(new Map())).to.equal(true);
  });

  it("returns true for an empty set", () => {
    expect(isEmpty(new Set())).to.equal(true);
  });

  it("returns false for non-empty map", () => {
    const catalog = new Map();
    catalog.set("oatmeal", 100);

    expect(isEmpty(catalog)).to.equal(false);
  });

  it("returns false for non-empty set", () => {
    const categories = new Set(["food"]);
    expect(isEmpty(categories)).to.equal(false);
  });

  it("returns true for a true boolean value", () => {
    expect(isEmpty(true)).to.equal(true);
  });

  it("returns false for a false boolean value", () => {
    expect(isEmpty(false)).to.equal(true);
  });

  it("returns true for an empty product prototype", () => {
    function Product() {}

    expect(isEmpty(Product.prototype)).to.equal(true);
  });

  it("returns false for non-empty product prototype", () => {
    function Product() {}
    Product.prototype.category = "food";
    expect(isEmpty(Product.prototype)).to.equal(false);
  });

  it("returns true for an empty product image buffer", () => {
    expect(isEmpty(Buffer.alloc(0))).to.equal(true);
  });

  it("returns false for a non-empty product image buffer", () => {
    expect(isEmpty(Buffer.from("image"))).to.equal(false);
  });

  it("returns true for empty arguments", () => {
    function createOrder() {
      return isEmpty(arguments);
    }

    expect(createOrder()).to.equal(true);
  });

  it("returns false for order arguments containing products", () => {
    function createOrder() {
      return isEmpty(arguments);
    }

    expect(createOrder("oatmeal")).to.equal(false);
  });
});
