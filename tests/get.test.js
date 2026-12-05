import { expect } from "chai";
import get from "../src/get.js";

describe("get - unit tests for the get function", () => {
  it("returns the correct value from a simple path", () => {
    const product = {
      price: 49.9,
    };

    expect(get(product, "price")).to.equal(49.9);
  });

  it("returns the correct value from a nested path", () => {
    const product = {
      details: {
        manufacturer: {
          name: "Oatly",
        },
      },
    };

    expect(get(product, "details.manufacturer.name")).to.equal("Oatly");
  });

  it("returns the correct detail of the first product in the products catalog", () => {
    const catalog = {
      products: [
        {
          name: "Oatmeal",
          price: 0.99,
        },
        {
          name: "Rye bread",
          price: 1.1,
        },
      ],
    };

    expect(get(catalog, "products[0].price")).to.equal(0.99);
  });

  it("returns a nested product price from the first item in the products array", () => {
    const catalog = {
      products: [
        {
          name: "Oatmeal",
          details: {
            price: 0.99,
          },
        },
        {
          name: "Rye bread",
          price: 1.1,
        },
      ],
    };

    expect(get(catalog, "products[0].details.price")).to.equal(0.99);
  });

  it("return default value for undefined paths", () => {
    const product = {
      price: 49.9,
    };

    expect(get(product, "name", "default")).to.equal("default");
  });

  it("return default value for undefined object", () => {
    const product = {
      details: {
        manufacturer: {
          name: "Oatly",
        },
      },
    };

    expect(get(product, "details.manufacturer.price", "default")).to.equal(
      "default",
    );
  });

  it("return default value for null object", () => {
    const product = {
      details: {
        manufacturer: {
          name: "Oatly",
        },
      },
    };

    expect(get(null, "details.manufacturer.name", "default")).to.equal(
      "default",
    );
  });

  it("return undefined for undefined paths without default definition", () => {
    const product = {
      price: 49.9,
    };

    expect(get(product, "name")).to.equal(undefined);
  });

  it("return undefined for null object without default definition", () => {
    const product = {
      price: 49.9,
    };

    expect(get(null, "price")).to.equal(undefined);
  });
});
