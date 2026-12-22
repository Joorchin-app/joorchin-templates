import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend } from "../src/lib/plant-finder.js";

const LIGHT = ["low", "medium", "bright", "sunny"];
const CARE = ["minimal", "weekly", "often"];
const SPACE = ["desk", "corner", "balcony", "garden"];
// Plant families the finder names that are (or may be) toxic to children or pets.
const TOXIC = /سانسوریا|مونسترا|زامیوفولیا/;

for (const light of LIGHT) {
  for (const care of CARE) {
    test(`household=yes, light=${light}, care=${care} only gets safety guidance`, () => {
      for (const space of SPACE) {
        const result = recommend({ light, space, care, household: "yes" });
        assert.match(result.title, /کم‌خطر/, space);
        assert.doesNotMatch(`${result.title} ${result.why}`, TOXIC, space);
      }
    });
  }
}

test("without the household restriction, low light + minimal care still suggests Sansevieria", () => {
  for (const household of ["no", "unsure"]) {
    assert.match(recommend({ light: "low", space: "corner", care: "minimal", household }).title, /سانسوریا/);
  }
});
