import { describe, expect, it } from "vitest";
import { slugify } from "./index.js";

describe("slugify", () => {
  it("converts text to a url-safe slug", () => {
    expect(slugify("  Hello, World!  ")).toBe("hello-world");
  });
});
