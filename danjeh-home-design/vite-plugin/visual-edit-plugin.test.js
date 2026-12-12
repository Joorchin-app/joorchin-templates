import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { visualEditPlugin } from "./visual-edit-plugin.js";

function transform(code) {
  return visualEditPlugin().transform(code, "/workspace/src/pages/Home.jsx").code;
}

describe("visual edit capability metadata", () => {
  it("marks expression-backed image attributes as dynamic", () => {
    const output = transform(
      `export function Home({ item }) { return <img src={item.image} alt={item.title} />; }`
    );

    expect(output).toContain('data-dynamic-attributes="src,alt"');
  });

  it("explicitly marks literal image attributes as safe", () => {
    const output = transform(
      `export function Home() { return <img src="/hero.jpg" alt="Hero" />; }`
    );

    expect(output).toContain('data-dynamic-attributes=""');
  });

  it("keeps missing legacy metadata distinct from an explicit empty capability", () => {
    const runtime = readFileSync(
      new URL("../public/visual-edit.js", import.meta.url),
      "utf8"
    );

    expect(runtime).toContain('element.hasAttribute("data-dynamic-attributes")');
    expect(runtime).toContain("info.attributeCapabilitiesVersion = 1");
    expect(runtime).toContain("info.dynamicAttributes = element");
  });
});
