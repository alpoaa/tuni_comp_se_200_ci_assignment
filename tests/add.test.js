import { expect } from "chai";
import add from "../src/add.js";

describe("add function - Pre planned tests", () => {
  it("Verify normal addition of two positive integers", () => {
    expect(add(10, 15)).to.equal(25);
  });
});
