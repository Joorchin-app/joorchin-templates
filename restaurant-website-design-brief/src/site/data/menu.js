const DIET_FILTER_KEYS = ["all", "vegetarian", "vegan", "gluten-free", "spicy"];
const TAG_META = {
  vegetarian: { short: "V", tone: "olive" },
  vegan: { short: "VG", tone: "olive" },
  "gluten-free": { short: "GF", tone: "sage" },
  spicy: { short: "SP", tone: "terracotta" },
  nut: { short: "N", tone: "clay" },
  raw: { short: "RAW", tone: "bark" }
};
const SEED_SECTIONS = [
  {
    slug: "hearth",
    title: "From the Hearth",
    titleFa: "\u0627\u0632 \u062F\u0644\u0650 \u0627\u062C\u0627\u0642",
    blurb: "Small plates finished in the embers \u2014 most arrive within minutes of the fire.",
    blurbFa: "\u0628\u0634\u0642\u0627\u0628\u200C\u0647\u0627\u06CC \u06A9\u0648\u0686\u06A9 \u06A9\u0647 \u062F\u0631 \u0630\u063A\u0627\u0644 \u062A\u0645\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u2014 \u0628\u06CC\u0634\u062A\u0631\u0634\u0627\u0646 \u0686\u0646\u062F \u062F\u0642\u06CC\u0642\u0647 \u0628\u0639\u062F \u0627\u0632 \u0622\u062A\u0634 \u0645\u06CC\u200C\u0631\u0633\u0646\u062F.",
    sortOrder: 1
  },
  {
    slug: "bread",
    title: "Wood-Oven Breads",
    titleFa: "\u0646\u0627\u0646\u0650 \u062A\u0646\u0648\u0631 \u0686\u0648\u0628\u06CC",
    blurb: "Baked at dawn in our 900\xB0 stone oven and served with cultured butter or our ember oil.",
    blurbFa: "\u0633\u062D\u0631\u06AF\u0627\u0647 \u062F\u0631 \u062A\u0646\u0648\u0631 \u0633\u0646\u06AF\u06CC \u06F9\u06F0\u06F0 \u062F\u0631\u062C\u0647 \u067E\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0628\u0627 \u06A9\u0631\u0647\u0654 \u062A\u062E\u0645\u06CC\u0631\u06CC \u06CC\u0627 \u0631\u0648\u063A\u0646 \u0630\u063A\u0627\u0644\u06CC \u0633\u0631\u0648 \u0645\u06CC\u200C\u0634\u0648\u062F.",
    sortOrder: 2
  },
  {
    slug: "pasta",
    title: "Handmade Pasta",
    titleFa: "\u067E\u0627\u0633\u062A\u0627\u06CC \u062E\u0627\u0646\u06AF\u06CC",
    blurb: "Rolled and cut in-house every afternoon. Half-portions available on request.",
    blurbFa: "\u0647\u0631 \u0628\u0639\u062F\u0627\u0632\u0638\u0647\u0631 \u062F\u0631 \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647\u0654 \u062E\u0648\u062F\u0645\u0627\u0646 \u0628\u0627\u0632 \u0648 \u0628\u0631\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0646\u0635\u0641\u200C\u067E\u0631\u0633 \u0647\u0645 \u0645\u0648\u062C\u0648\u062F \u0627\u0633\u062A.",
    sortOrder: 3
  },
  {
    slug: "fire",
    title: "Cooked Over Fire",
    titleFa: "\u067E\u062E\u062A\u0647 \u0628\u0631 \u0622\u062A\u0634",
    blurb: "Whole animals, day-boat fish and hearth-roasted vegetables from the wood grill.",
    blurbFa: "\u062D\u06CC\u0648\u0627\u0646 \u06A9\u0627\u0645\u0644\u060C \u0645\u0627\u0647\u06CC \u0635\u06CC\u062F\u0650 \u0631\u0648\u0632 \u0648 \u0633\u0628\u0632\u06CC\u062C\u0627\u062A \u0628\u0631\u0634\u062A\u0647 \u0627\u0632 \u06AF\u0631\u06CC\u0644 \u0686\u0648\u0628\u06CC.",
    sortOrder: 4
  },
  {
    slug: "garden",
    title: "Garden & Sides",
    titleFa: "\u0628\u0627\u063A \u0648 \u0645\u062E\u0644\u0641\u0627\u062A",
    blurb: "Produce from Sauvie Island farms, picked the morning we serve it.",
    blurbFa: "\u0645\u062D\u0635\u0648\u0644 \u0645\u0632\u0631\u0639\u0647\u200C\u0647\u0627\u06CC \u062C\u0632\u06CC\u0631\u0647\u0654 \u0633\u0627\u0648\u06CC\u060C \u0635\u0628\u062D\u0650 \u0647\u0645\u0627\u0646 \u0631\u0648\u0632\u06CC \u06A9\u0647 \u0633\u0631\u0648 \u0645\u06CC\u200C\u0634\u0648\u062F \u0686\u06CC\u062F\u0647 \u0634\u062F\u0647.",
    sortOrder: 5
  },
  {
    slug: "dessert",
    title: "Wood-Oven Desserts",
    titleFa: "\u062F\u0633\u0631\u0647\u0627\u06CC \u062A\u0646\u0648\u0631 \u0686\u0648\u0628\u06CC",
    blurb: "Order these when you order your mains \u2014 the oven does the rest.",
    blurbFa: "\u0627\u06CC\u0646\u200C\u0647\u0627 \u0631\u0627 \u0647\u0645\u0631\u0627\u0647 \u063A\u0630\u0627\u06CC \u0627\u0635\u0644\u06CC \u0633\u0641\u0627\u0631\u0634 \u062F\u0647\u06CC\u062F \u2014 \u0628\u0642\u06CC\u0647\u200C\u0627\u0634 \u06A9\u0627\u0631 \u062A\u0646\u0648\u0631 \u0627\u0633\u062A.",
    sortOrder: 6
  }
];
const SEED_ITEMS = [
  {
    slug: "ember-charred-leeks",
    section: "hearth",
    name: "Ember-Charred Leeks",
    nameFa: "\u062A\u0631\u0647\u200C\u0641\u0631\u0646\u06AF\u06CC \u0630\u063A\u0627\u0644\u06CC",
    description: "Hazelnut romesco, brown butter crumb, chive oil.",
    descriptionFa: "\u0631\u0648\u0645\u0633\u06A9\u0648\u06CC \u0641\u0646\u062F\u0642\u060C \u062E\u0631\u062F\u0647\u0654 \u06A9\u0631\u0647\u0654 \u0642\u0647\u0648\u0647\u200C\u0627\u06CC\u060C \u0631\u0648\u063A\u0646 \u062A\u0631\u0647.",
    priceCents: 1450,
    tags: ["vegetarian"]
  },
  {
    slug: "wood-fired-oysters",
    section: "hearth",
    name: "Wood-Fired Oysters",
    nameFa: "\u0635\u062F\u0641 \u062A\u0646\u0648\u0631\u06CC",
    description: "Six Willapa Bay oysters, smoked chili butter, pickled shallot.",
    descriptionFa: "\u0634\u0634 \u0635\u062F\u0641 \u062E\u0644\u06CC\u062C \u0648\u06CC\u0644\u0627\u067E\u0627\u060C \u06A9\u0631\u0647\u0654 \u0641\u0644\u0641\u0644 \u062F\u0648\u062F\u06CC\u060C \u0645\u0648\u0633\u06CC\u0631 \u062A\u0631\u0634.",
    priceCents: 2100,
    tags: ["spicy"],
    signature: true
  },
  {
    slug: "hearth-burrata",
    section: "hearth",
    name: "Hearth Burrata",
    nameFa: "\u0628\u0648\u0631\u0627\u062A\u0627\u06CC \u0627\u062C\u0627\u0642",
    description: "Blistered sungold tomatoes, basil oil, grilled levain.",
    descriptionFa: "\u06AF\u0648\u062C\u0647\u200C\u0647\u0627\u06CC \u0633\u0627\u0646\u200C\u06AF\u0644\u062F \u06A9\u0628\u0627\u0628\u06CC\u060C \u0631\u0648\u063A\u0646 \u0631\u06CC\u062D\u0627\u0646\u060C \u0646\u0627\u0646 \u062A\u0631\u0634 \u06AF\u0631\u06CC\u0644.",
    priceCents: 1850,
    tags: ["vegetarian"]
  },
  {
    slug: "smoked-beet-carpaccio",
    section: "hearth",
    name: "Smoked Beet Carpaccio",
    nameFa: "\u06A9\u0627\u0631\u067E\u0627\u0686\u0648\u06CC \u0686\u063A\u0646\u062F\u0631 \u062F\u0648\u062F\u06CC",
    description: "Whipped goat cheese, candied walnut, sherry gastrique.",
    descriptionFa: "\u067E\u0646\u06CC\u0631 \u0628\u0632 \u0632\u062F\u0647\u200C\u0634\u062F\u0647\u060C \u06AF\u0631\u062F\u0648\u06CC \u0634\u06A9\u0631\u06CC\u060C \u0633\u0633 \u0634\u0631\u06CC.",
    priceCents: 1600,
    tags: ["vegetarian", "gluten-free", "nut"]
  },
  {
    slug: "ember-roasted-marrow",
    section: "hearth",
    name: "Roasted Bone Marrow",
    nameFa: "\u0645\u063A\u0632 \u0627\u0633\u062A\u062E\u0648\u0627\u0646 \u0628\u0631\u0634\u062A\u0647",
    description: "Parsley salad, ember salt, grilled sourdough.",
    descriptionFa: "\u0633\u0627\u0644\u0627\u062F \u062C\u0639\u0641\u0631\u06CC\u060C \u0646\u0645\u06A9 \u0630\u063A\u0627\u0644\u06CC\u060C \u0646\u0627\u0646 \u062A\u0631\u0634 \u06AF\u0631\u06CC\u0644.",
    priceCents: 1900,
    signature: true
  },
  {
    slug: "charred-shishito",
    section: "hearth",
    name: "Charred Shishitos",
    nameFa: "\u0641\u0644\u0641\u0644 \u0634\u06CC\u062B\u06CC\u062A\u0648\u06CC \u06A9\u0628\u0627\u0628\u06CC",
    description: "Togarashi, lime, flaky salt.",
    descriptionFa: "\u062A\u0648\u06AF\u0627\u0631\u0627\u0634\u06CC\u060C \u0644\u06CC\u0645\u0648\u060C \u0646\u0645\u06A9 \u062F\u0631\u0634\u062A.",
    priceCents: 1100,
    tags: ["vegan", "gluten-free", "spicy"]
  },
  {
    slug: "hearth-sourdough",
    section: "bread",
    name: "Hearth Sourdough",
    nameFa: "\u0646\u0627\u0646 \u062A\u0631\u0634\u0650 \u0627\u062C\u0627\u0642",
    description: "Whole loaf, 48-hour ferment, cultured butter, ember oil.",
    descriptionFa: "\u0646\u0627\u0646 \u06A9\u0627\u0645\u0644\u060C \u062A\u062E\u0645\u06CC\u0631 \u06F4\u06F8 \u0633\u0627\u0639\u062A\u0647\u060C \u06A9\u0631\u0647\u0654 \u062A\u062E\u0645\u06CC\u0631\u06CC\u060C \u0631\u0648\u063A\u0646 \u0630\u063A\u0627\u0644\u06CC.",
    priceCents: 1200,
    tags: ["vegetarian"],
    signature: true
  },
  {
    slug: "flatbread-whipped-ricotta",
    section: "bread",
    name: "Flatbread \xB7 Whipped Ricotta",
    nameFa: "\u0646\u0627\u0646 \u062A\u062E\u062A \u0628\u0627 \u0631\u06CC\u06A9\u0648\u062A\u0627\u06CC \u0632\u062F\u0647\u200C\u0634\u062F\u0647",
    description: "Hot honey, thyme, cracked pepper.",
    descriptionFa: "\u0639\u0633\u0644 \u062A\u0646\u062F\u060C \u0622\u0648\u06CC\u0634\u0646\u060C \u0641\u0644\u0641\u0644 \u0633\u06CC\u0627\u0647 \u0634\u06A9\u0633\u062A\u0647.",
    priceCents: 1700,
    tags: ["vegetarian"]
  },
  {
    slug: "flatbread-crimini",
    section: "bread",
    name: "Flatbread \xB7 Wild Mushroom",
    nameFa: "\u0646\u0627\u0646 \u062A\u062E\u062A \u0628\u0627 \u0642\u0627\u0631\u0686 \u0648\u062D\u0634\u06CC",
    description: "Crimini, taleggio, rosemary, black garlic.",
    descriptionFa: "\u0642\u0627\u0631\u0686 \u06A9\u0631\u0645\u06CC\u0646\u06CC\u060C \u062A\u0627\u0644\u06AF\u06CC\u0648\u060C \u0631\u0632\u0645\u0627\u0631\u06CC\u060C \u0633\u06CC\u0631 \u0633\u06CC\u0627\u0647.",
    priceCents: 1900,
    tags: ["vegetarian"]
  },
  {
    slug: "focaccia",
    section: "bread",
    name: "Rosemary Focaccia",
    nameFa: "\u0641\u0648\u06A9\u0627\u0686\u06CC\u0627\u06CC \u0631\u0632\u0645\u0627\u0631\u06CC",
    description: "Olive oil, flaky salt \u2014 half pan.",
    descriptionFa: "\u0631\u0648\u063A\u0646 \u0632\u06CC\u062A\u0648\u0646\u060C \u0646\u0645\u06A9 \u062F\u0631\u0634\u062A \u2014 \u0646\u0635\u0641 \u0633\u06CC\u0646\u06CC.",
    priceCents: 950,
    tags: ["vegan"]
  },
  {
    slug: "cacio-e-pepe",
    section: "pasta",
    name: "Tonnarelli Cacio e Pepe",
    nameFa: "\u062A\u0648\u0646\u0627\u0631\u0644\u06CC \u06A9\u0627\u0686\u0648 \u0626\u0647 \u067E\u0647\u200C\u067E\u0647",
    description: "Aged pecorino, toasted black pepper, nothing else.",
    descriptionFa: "\u067E\u06A9\u0648\u0631\u06CC\u0646\u0648\u06CC \u06A9\u0647\u0646\u0647\u060C \u0641\u0644\u0641\u0644 \u0633\u06CC\u0627\u0647 \u0628\u0648\u200C\u062F\u0627\u062F\u0647\u060C \u0647\u0645\u06CC\u0646 \u0648 \u0628\u0633.",
    priceCents: 2200,
    tags: ["vegetarian"],
    signature: true
  },
  {
    slug: "squid-ink-tagliatelle",
    section: "pasta",
    name: "Squid Ink Tagliatelle",
    nameFa: "\u062A\u0627\u06AF\u0644\u06CC\u0627\u062A\u0644 \u0628\u0627 \u062C\u0648\u0647\u0631 \u0645\u0627\u0647\u06CC \u0645\u0631\u06A9\u0628",
    description: "Dungeness crab, calabrian chili, bottarga, lemon.",
    descriptionFa: "\u062E\u0631\u0686\u0646\u06AF \u062F\u0627\u0646\u062C\u0646\u0650\u0633\u060C \u0641\u0644\u0641\u0644 \u06A9\u0627\u0644\u0627\u0628\u0631\u06CC\u0627\u06CC\u06CC\u060C \u0628\u0648\u062A\u0627\u0631\u06AF\u0627\u060C \u0644\u06CC\u0645\u0648.",
    priceCents: 3400,
    tags: ["spicy"]
  },
  {
    slug: "brown-butter-ravioli",
    section: "pasta",
    name: "Brown Butter Ravioli",
    nameFa: "\u0631\u0627\u0648\u06CC\u0648\u0644\u06CC \u0628\u0627 \u06A9\u0631\u0647\u0654 \u0642\u0647\u0648\u0647\u200C\u0627\u06CC",
    description: "Delicata squash, sage, amaretti crumb, parmigiano.",
    descriptionFa: "\u06A9\u062F\u0648\u060C \u0645\u0631\u06CC\u0645\u200C\u06AF\u0644\u06CC\u060C \u062E\u0631\u062F\u0647\u0654 \u0622\u0645\u0627\u0631\u062A\u06CC\u060C \u067E\u0627\u0631\u0645\u06CC\u062C\u0627\u0646\u0648.",
    priceCents: 2700,
    tags: ["vegetarian", "nut"]
  },
  {
    slug: "ragu-pappardelle",
    section: "pasta",
    name: "Braised Lamb Pappardelle",
    nameFa: "\u067E\u0627\u067E\u0627\u0631\u062F\u0644 \u0628\u0627 \u0628\u0631\u0647\u0654 \u0622\u0631\u0627\u0645\u200C\u067E\u0632",
    description: "Shoulder braised six hours over embers, mint, pecorino.",
    descriptionFa: "\u0634\u0627\u0646\u0647\u0654 \u0628\u0631\u0647 \u06A9\u0647 \u0634\u0634 \u0633\u0627\u0639\u062A \u0631\u0648\u06CC \u0630\u063A\u0627\u0644 \u067E\u062E\u062A\u0647\u060C \u0646\u0639\u0646\u0627\u060C \u067E\u06A9\u0648\u0631\u06CC\u0646\u0648.",
    priceCents: 3100,
    signature: true
  },
  {
    slug: "aglio-olio",
    section: "pasta",
    name: "Aglio, Olio & Peperoncino",
    nameFa: "\u0622\u06AF\u0644\u06CC\u0648 \u0627\u0648\u0644\u06CC\u0648 \u0648 \u0641\u0644\u0641\u0644",
    description: "Slow-toasted garlic, chili, parsley \u2014 add an egg for $3.",
    descriptionFa: "\u0633\u06CC\u0631 \u0622\u0631\u0627\u0645\u200C\u0628\u0648\u200C\u062F\u0627\u062F\u0647\u060C \u0641\u0644\u0641\u0644\u060C \u062C\u0639\u0641\u0631\u06CC \u2014 \u062A\u062E\u0645\u200C\u0645\u0631\u063A \u06F3 \u062F\u0644\u0627\u0631.",
    priceCents: 2e3,
    tags: ["vegan", "spicy"]
  },
  {
    slug: "dry-aged-ribeye",
    section: "fire",
    name: "Dry-Aged Ribeye",
    nameFa: "\u0631\u06CC\u0628\u200C\u0622\u06CC \u0631\u0650\u0633\u062A\u0650 \u062E\u0634\u06A9",
    description: "45-day aged, ember-roasted bone marrow, charred allium, jus.",
    descriptionFa: "\u06F4\u06F5 \u0631\u0648\u0632 \u0627\u0633\u062A\u0631\u0627\u062D\u062A\u060C \u0645\u063A\u0632 \u0627\u0633\u062A\u062E\u0648\u0627\u0646 \u0630\u063A\u0627\u0644\u06CC\u060C \u067E\u06CC\u0627\u0632\u0686\u0647\u0654 \u06A9\u0628\u0627\u0628\u06CC\u060C \u0633\u0633 \u06AF\u0648\u0634\u062A.",
    priceCents: 6800,
    tags: ["gluten-free"],
    signature: true
  },
  {
    slug: "whole-branzino",
    section: "fire",
    name: "Whole Roasted Branzino",
    nameFa: "\u0628\u0631\u0627\u0646\u0632\u06CC\u0646\u0648\u06CC \u06A9\u0627\u0645\u0644 \u062A\u0646\u0648\u0631\u06CC",
    description: "Salt-crusted, fennel pollen, preserved lemon, salsa verde.",
    descriptionFa: "\u067E\u0648\u0633\u062A\u0647\u0654 \u0646\u0645\u06A9\u060C \u06AF\u0631\u062F\u0647\u0654 \u0631\u0627\u0632\u06CC\u0627\u0646\u0647\u060C \u0644\u06CC\u0645\u0648\u06CC \u062A\u0631\u0634\u06CC\u060C \u0633\u0627\u0644\u0633\u0627 \u0648\u0631\u062F\u0647.",
    priceCents: 4600,
    tags: ["gluten-free"]
  },
  {
    slug: "half-chicken",
    section: "fire",
    name: "Half Hearth Chicken",
    nameFa: "\u0646\u06CC\u0645\u200C\u0645\u0631\u063A\u0650 \u0627\u062C\u0627\u0642",
    description: "Brined 24 hours, ember jus, charred lemon, chicken fat potatoes.",
    descriptionFa: "\u06F2\u06F4 \u0633\u0627\u0639\u062A \u062F\u0631 \u0622\u0628\u200C\u0646\u0645\u06A9\u060C \u0633\u0633 \u0627\u062C\u0627\u0642\u060C \u0644\u06CC\u0645\u0648\u06CC \u06A9\u0628\u0627\u0628\u06CC\u060C \u0633\u06CC\u0628\u200C\u0632\u0645\u06CC\u0646\u06CC \u0628\u0627 \u0686\u0631\u0628\u06CC \u0645\u0631\u063A.",
    priceCents: 3600,
    tags: ["gluten-free"]
  },
  {
    slug: "pork-chop",
    section: "fire",
    name: "Smoked Pork Chop",
    nameFa: "\u0631\u0627\u0633\u062A\u0647\u0654 \u062E\u0648\u06A9 \u062F\u0648\u062F\u06CC",
    description: "Applewood smoke, burnt apple mostarda, watercress.",
    descriptionFa: "\u062F\u0648\u062F \u0686\u0648\u0628 \u0633\u06CC\u0628\u060C \u0645\u0648\u0633\u062A\u0627\u0631\u062F\u0627\u06CC \u0633\u06CC\u0628\u060C \u0634\u0627\u0647\u06CC \u0622\u0628\u06CC.",
    priceCents: 4100,
    tags: ["gluten-free"]
  },
  {
    slug: "cauliflower-steak",
    section: "fire",
    name: "Whole Roasted Cauliflower",
    nameFa: "\u06AF\u0644\u200C\u06A9\u0644\u0645 \u06A9\u0627\u0645\u0644 \u0628\u0631\u0634\u062A\u0647",
    description: "Tahini, pomegranate, dukkah, herb salad.",
    descriptionFa: "\u0637\u062D\u06CC\u0646\u06CC\u060C \u0627\u0646\u0627\u0631\u060C \u062F\u0642\u0647\u060C \u0633\u0627\u0644\u0627\u062F \u0633\u0628\u0632\u06CC.",
    priceCents: 2800,
    tags: ["vegan", "gluten-free", "nut"]
  },
  {
    slug: "little-gems",
    section: "garden",
    name: "Little Gems",
    nameFa: "\u06A9\u0627\u0647\u0648\u06CC \u0644\u06CC\u062A\u0644 \u062C\u0650\u0645\u0632",
    description: "Green goddess, radish, pickled shallot.",
    descriptionFa: "\u0633\u0633 \u0627\u0644\u0647\u0647\u0654 \u0633\u0628\u0632\u060C \u062A\u0631\u0628\u0686\u0647\u060C \u0645\u0648\u0633\u06CC\u0631 \u062A\u0631\u0634\u06CC.",
    priceCents: 1300,
    tags: ["vegetarian", "gluten-free"]
  },
  {
    slug: "ember-potatoes",
    section: "garden",
    name: "Ember Potatoes",
    nameFa: "\u0633\u06CC\u0628\u200C\u0632\u0645\u06CC\u0646\u06CC \u0630\u063A\u0627\u0644\u06CC",
    description: "Cooked in the coals, rosemary salt, garlic aioli.",
    descriptionFa: "\u062F\u0631 \u0630\u063A\u0627\u0644 \u067E\u062E\u062A\u0647\u060C \u0646\u0645\u06A9 \u0631\u0632\u0645\u0627\u0631\u06CC\u060C \u0645\u0627\u06CC\u0648\u0646\u0632 \u0633\u06CC\u0631.",
    priceCents: 1200,
    tags: ["vegetarian", "gluten-free"],
    signature: true
  },
  {
    slug: "heirloom-tomatoes",
    section: "garden",
    name: "Heirloom Tomatoes",
    nameFa: "\u06AF\u0648\u062C\u0647\u200C\u0647\u0627\u06CC \u0627\u0631\u062B\u06CC",
    description: "Strawberry balsamic, basil, olive oil, sea salt.",
    descriptionFa: "\u0628\u0627\u0644\u0632\u0627\u0645\u06CC\u06A9 \u062A\u0648\u062A\u200C\u0641\u0631\u0646\u06AF\u06CC\u060C \u0631\u06CC\u062D\u0627\u0646\u060C \u0631\u0648\u063A\u0646 \u0632\u06CC\u062A\u0648\u0646\u060C \u0646\u0645\u06A9 \u062F\u0631\u06CC\u0627.",
    priceCents: 1400,
    tags: ["vegan", "gluten-free"]
  },
  {
    slug: "charred-broccolini",
    section: "garden",
    name: "Charred Broccolini",
    nameFa: "\u0628\u0631\u0648\u06A9\u0648\u0644\u06CC\u0646\u06CC \u06A9\u0628\u0627\u0628\u06CC",
    description: "Chili, garlic, lemon zest.",
    descriptionFa: "\u0641\u0644\u0641\u0644\u060C \u0633\u06CC\u0631\u060C \u067E\u0648\u0633\u062A \u0644\u06CC\u0645\u0648.",
    priceCents: 1200,
    tags: ["vegan", "gluten-free", "spicy"]
  },
  {
    slug: "beet-salad",
    section: "garden",
    name: "Beet & Farro Salad",
    nameFa: "\u0633\u0627\u0644\u0627\u062F \u0686\u063A\u0646\u062F\u0631 \u0648 \u0641\u0627\u0631\u0648",
    description: "Pickled mustard seed, feta, mint, cider vinaigrette.",
    descriptionFa: "\u062F\u0627\u0646\u0647\u0654 \u062E\u0631\u062F\u0644 \u062A\u0631\u0634\u06CC\u060C \u0641\u062A\u0627\u060C \u0646\u0639\u0646\u0627\u060C \u0633\u0633 \u0633\u06CC\u0628.",
    priceCents: 1550,
    tags: ["vegetarian"]
  },
  {
    slug: "olive-oil-cake",
    section: "dessert",
    name: "Olive Oil Cake",
    nameFa: "\u06A9\u06CC\u06A9 \u0631\u0648\u063A\u0646 \u0632\u06CC\u062A\u0648\u0646",
    description: "Roasted stone fruit, mascarpone, ember honey.",
    descriptionFa: "\u0645\u06CC\u0648\u0647\u0654 \u0647\u0633\u062A\u0647\u200C\u062F\u0627\u0631 \u0628\u0631\u0634\u062A\u0647\u060C \u0645\u0627\u0633\u06A9\u0627\u0631\u067E\u0648\u0646\u0647\u060C \u0639\u0633\u0644 \u0630\u063A\u0627\u0644\u06CC.",
    priceCents: 1300,
    tags: ["vegetarian"],
    signature: true
  },
  {
    slug: "burnt-basque-cheesecake",
    section: "dessert",
    name: "Burnt Basque Cheesecake",
    nameFa: "\u0686\u06CC\u0632\u06A9\u06CC\u06A9 \u0633\u0648\u062E\u062A\u0647\u0654 \u0628\u0627\u0633\u06A9",
    description: "Wood-oven caramelised top, macerated berries.",
    descriptionFa: "\u0633\u0637\u062D \u06A9\u0627\u0631\u0627\u0645\u0644\u06CC\u200C\u0634\u062F\u0647 \u062F\u0631 \u062A\u0646\u0648\u0631 \u0686\u0648\u0628\u06CC\u060C \u062A\u0648\u062A\u200C\u0647\u0627\u06CC \u062E\u06CC\u0633\u0627\u0646\u062F\u0647.",
    priceCents: 1400,
    tags: ["vegetarian", "gluten-free"]
  },
  {
    slug: "dark-chocolate-tart",
    section: "dessert",
    name: "Dark Chocolate Tart",
    nameFa: "\u062A\u0627\u0631\u062A \u0634\u06A9\u0644\u0627\u062A \u062A\u0644\u062E",
    description: "Smoked salt, cr\xE8me fra\xEEche.",
    descriptionFa: "\u0646\u0645\u06A9 \u062F\u0648\u062F\u06CC\u060C \u062E\u0627\u0645\u0647\u0654 \u062A\u0631\u0634.",
    priceCents: 1350,
    tags: ["vegetarian"]
  },
  {
    slug: "affogato",
    section: "dessert",
    name: "Affogato al Fuoco",
    nameFa: "\u0622\u0641\u0648\u06AF\u0627\u062A\u0648 \u0627\u064E\u0644 \u0641\u0648\u0626\u0648\u06A9\u0648",
    description: "Vanilla gelato, ember-roasted espresso, amaretti.",
    descriptionFa: "\u0628\u0633\u062A\u0646\u06CC \u0648\u0627\u0646\u06CC\u0644\u060C \u0627\u0633\u067E\u0631\u0633\u0648\u06CC \u0630\u063A\u0627\u0644\u06CC\u060C \u0622\u0645\u0627\u0631\u062A\u06CC.",
    priceCents: 1100,
    tags: ["vegetarian", "nut"]
  }
];
const SEED_REVIEWS = [
  {
    author: "Marguerite D.",
    authorFa: "\u0645\u0627\u0631\u06AF\u0631\u06CC\u062A \u062F.",
    meta: "Anniversary dinner \xB7 Regular since 2018",
    metaFa: "\u0634\u0627\u0645 \u0633\u0627\u0644\u06AF\u0631\u062F \xB7 \u0645\u0634\u062A\u0631\u06CC \u062B\u0627\u0628\u062A \u0627\u0632 \u06F2\u06F0\u06F1\u06F8",
    rating: 5,
    body: "We have eaten here maybe forty times and the ribeye has never once been off. The room smells like woodsmoke and bread, the servers remember your name, and the wine list is priced like they actually want you to drink it.",
    bodyFa: "\u0634\u0627\u06CC\u062F \u0686\u0647\u0644 \u0628\u0627\u0631 \u0627\u06CC\u0646\u062C\u0627 \u063A\u0630\u0627 \u062E\u0648\u0631\u062F\u0647\u200C\u0627\u06CC\u0645 \u0648 \u0631\u06CC\u0628\u200C\u0622\u06CC \u062D\u062A\u06CC \u06CC\u06A9 \u0628\u0627\u0631 \u0647\u0645 \u0628\u062F \u0646\u0628\u0648\u062F\u0647. \u0633\u0627\u0644\u0646 \u0628\u0648\u06CC \u062F\u0648\u062F \u0686\u0648\u0628 \u0648 \u0646\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F\u060C \u0645\u06CC\u0632\u0628\u0627\u0646\u200C\u0647\u0627 \u0627\u0633\u0645\u062A\u0627\u0646 \u0631\u0627 \u0628\u0647 \u06CC\u0627\u062F \u0645\u06CC\u200C\u0622\u0648\u0631\u0646\u062F \u0648 \u0642\u06CC\u0645\u062A \u0641\u0647\u0631\u0633\u062A \u0634\u0631\u0627\u0628 \u0637\u0648\u0631\u06CC \u0627\u0633\u062A \u06A9\u0647 \u0648\u0627\u0642\u0639\u0627\u064B \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u0646\u062F \u0634\u0631\u0627\u0628 \u0628\u0646\u0648\u0634\u06CC\u062F.",
    source: "Google",
    sortOrder: 1
  },
  {
    author: "Tobias R.",
    authorFa: "\u062A\u0648\u0628\u06CC\u0627\u0633 \u0631.",
    meta: "Party of six, Saturday",
    metaFa: "\u0645\u06CC\u0632 \u0634\u0634\u200C\u0646\u0641\u0631\u0647\u060C \u0634\u0646\u0628\u0647",
    rating: 5,
    body: "Booked for my father's 70th and they sat us by the hearth without being asked. The whole branzino came out crackling, they deboned it tableside, and the burnt Basque cheesecake silenced a table of six loud people.",
    bodyFa: "\u0628\u0631\u0627\u06CC \u0647\u0641\u062A\u0627\u062F\u0633\u0627\u0644\u06AF\u06CC \u067E\u062F\u0631\u0645 \u0631\u0632\u0631\u0648 \u06A9\u0631\u062F\u0645 \u0648 \u0628\u062F\u0648\u0646 \u0627\u06CC\u0646\u06A9\u0647 \u0628\u06AF\u0648\u06CC\u06CC\u0645 \u0645\u0627 \u0631\u0627 \u06A9\u0646\u0627\u0631 \u0627\u062C\u0627\u0642 \u0646\u0634\u0627\u0646\u062F\u0646\u062F. \u0628\u0631\u0627\u0646\u0632\u06CC\u0646\u0648\u06CC \u06A9\u0627\u0645\u0644 \u062A\u0631\u06A9\u200C\u062E\u0648\u0631\u0627\u0646 \u0622\u0645\u062F\u060C \u06A9\u0646\u0627\u0631 \u0645\u06CC\u0632 \u0627\u0633\u062A\u062E\u0648\u0627\u0646\u200C\u0647\u0627\u06CC\u0634 \u0631\u0627 \u062C\u062F\u0627 \u06A9\u0631\u062F\u0646\u062F \u0648 \u0686\u06CC\u0632\u06A9\u06CC\u06A9 \u0633\u0648\u062E\u062A\u0647\u060C \u0634\u0634 \u0622\u062F\u0645 \u067E\u0631\u0633\u0631\u0648\u0635\u062F\u0627 \u0631\u0627 \u0633\u0627\u06A9\u062A \u06A9\u0631\u062F.",
    source: "Google",
    sortOrder: 2
  },
  {
    author: "Priya N.",
    authorFa: "\u067E\u0631\u06CC\u0627 \u0646.",
    meta: "Gluten-free diner",
    metaFa: "\u0645\u0647\u0645\u0627\u0646 \u0628\u062F\u0648\u0646 \u06AF\u0644\u0648\u062A\u0646",
    rating: 5,
    body: "Finally a fire kitchen that treats gluten-free like a menu and not an apology. Half the menu is already GF, the kitchen changed gloves without a fuss, and the ember potatoes are the best thing I ate all year.",
    bodyFa: "\u0628\u0627\u0644\u0627\u062E\u0631\u0647 \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647\u200C\u0627\u06CC \u0628\u0627 \u0622\u062A\u0634 \u06A9\u0647 \u0628\u062F\u0648\u0646 \u06AF\u0644\u0648\u062A\u0646 \u0631\u0627 \u0645\u062B\u0644 \u06CC\u06A9 \u0645\u0646\u0648 \u0645\u06CC\u200C\u0628\u06CC\u0646\u062F \u0646\u0647 \u06CC\u06A9 \u0639\u0630\u0631\u062E\u0648\u0627\u0647\u06CC. \u0646\u0635\u0641 \u0645\u0646\u0648 \u0627\u0632 \u0642\u0628\u0644 GF \u0627\u0633\u062A\u060C \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647 \u0628\u062F\u0648\u0646 \u0647\u06CC\u0686 \u0628\u0647\u0627\u0646\u0647\u200C\u0627\u06CC \u062F\u0633\u062A\u06A9\u0634 \u0631\u0627 \u0639\u0648\u0636 \u06A9\u0631\u062F \u0648 \u0633\u06CC\u0628\u200C\u0632\u0645\u06CC\u0646\u06CC \u0630\u063A\u0627\u0644\u06CC \u0628\u0647\u062A\u0631\u06CC\u0646 \u0686\u06CC\u0632\u06CC \u0628\u0648\u062F \u06A9\u0647 \u0627\u0645\u0633\u0627\u0644 \u062E\u0648\u0631\u062F\u0645.",
    source: "Yelp",
    sortOrder: 3
  },
  {
    author: "Cormac & Elise",
    authorFa: "\u06A9\u0648\u0631\u0645\u06A9 \u0648 \u0627\u0644\u06CC\u0633",
    meta: "Visiting from Dublin",
    metaFa: "\u0645\u0647\u0645\u0627\u0646 \u0627\u0632 \u062F\u0648\u0628\u0644\u06CC\u0646",
    rating: 5,
    body: "Walked in on a Tuesday with no booking and got two seats at the hearth counter. Watching the chef work that fire is the whole show. The cacio e pepe alone justified the flight.",
    bodyFa: "\u0633\u0647\u200C\u0634\u0646\u0628\u0647 \u0628\u062F\u0648\u0646 \u0631\u0632\u0631\u0648 \u0631\u0641\u062A\u06CC\u0645 \u0648 \u062F\u0648 \u0635\u0646\u062F\u0644\u06CC \u06A9\u0646\u0627\u0631 \u06A9\u0627\u0646\u062A\u0631 \u0627\u062C\u0627\u0642 \u06AF\u0631\u0641\u062A\u06CC\u0645. \u062A\u0645\u0627\u0634\u0627\u06CC \u06A9\u0627\u0631 \u0633\u0631\u0622\u0634\u067E\u0632 \u0628\u0627 \u0622\u062A\u0634\u060C \u062E\u0648\u062F\u0634 \u062A\u0645\u0627\u0645 \u0646\u0645\u0627\u06CC\u0634 \u0627\u0633\u062A. \u06A9\u0627\u0686\u0648 \u0626\u0647 \u067E\u0647\u200C\u067E\u0647 \u0628\u0647\u200C\u062A\u0646\u0647\u0627\u06CC\u06CC \u0627\u0631\u0632\u0634 \u0633\u0641\u0631 \u0631\u0627 \u062F\u0627\u0634\u062A.",
    source: "Tripadvisor",
    sortOrder: 4
  },
  {
    author: "Dana Whitfield",
    authorFa: "\u062F\u0627\u0646\u0627 \u0648\u06CC\u062A\u0641\u06CC\u0644\u062F",
    meta: "Portland Monthly reader poll",
    metaFa: "\u0646\u0638\u0631\u0633\u0646\u062C\u06CC \u062E\u0648\u0627\u0646\u0646\u062F\u06AF\u0627\u0646 \u067E\u0648\u0631\u062A\u0644\u0646\u062F \u0645\u0627\u0646\u062A\u0644\u06CC",
    rating: 5,
    body: "The most confident cooking in the city. Nothing on the plate needs explaining \u2014 smoke, salt, acid, and whatever the farms sent that morning.",
    bodyFa: "\u0628\u0627\u200C\u0627\u0639\u062A\u0645\u0627\u062F\u062A\u0631\u06CC\u0646 \u0622\u0634\u067E\u0632\u06CC \u0634\u0647\u0631. \u0647\u06CC\u0686 \u0686\u06CC\u0632 \u0631\u0648\u06CC \u0628\u0634\u0642\u0627\u0628 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u062A\u0648\u0636\u06CC\u062D \u0646\u062F\u0627\u0631\u062F \u2014 \u062F\u0648\u062F\u060C \u0646\u0645\u06A9\u060C \u0627\u0633\u06CC\u062F \u0648 \u0647\u0631 \u0686\u0647 \u0645\u0632\u0631\u0639\u0647\u200C\u0647\u0627 \u0622\u0646 \u0635\u0628\u062D \u0641\u0631\u0633\u062A\u0627\u062F\u0647\u200C\u0627\u0646\u062F.",
    source: "Press",
    sortOrder: 5
  },
  {
    author: "Jonah P.",
    authorFa: "\u062C\u0648\u0646\u0627 \u067E.",
    meta: "Weeknight regular",
    metaFa: "\u0645\u0634\u062A\u0631\u06CC \u0634\u0628\u200C\u0647\u0627\u06CC \u0648\u0633\u0637 \u0647\u0641\u062A\u0647",
    rating: 4,
    body: "Go early or go late. Peak hours on a Friday the room is loud and the flatbread takes a while \u2014 but you are here to sit by a fire, so order the focaccia and settle in.",
    bodyFa: "\u0632\u0648\u062F \u0628\u0631\u0648\u06CC\u062F \u06CC\u0627 \u062F\u06CC\u0631. \u062F\u0631 \u0633\u0627\u0639\u0627\u062A \u0634\u0644\u0648\u063A \u062C\u0645\u0639\u0647 \u0633\u0627\u0644\u0646 \u067E\u0631\u0633\u0631\u0648\u0635\u062F\u0627\u0633\u062A \u0648 \u0646\u0627\u0646 \u062A\u062E\u062A \u06A9\u0645\u06CC \u0637\u0648\u0644 \u0645\u06CC\u200C\u06A9\u0634\u062F \u2014 \u0627\u0645\u0627 \u0634\u0645\u0627 \u0622\u0645\u062F\u0647\u200C\u0627\u06CC\u062F \u06A9\u0646\u0627\u0631 \u0622\u062A\u0634 \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F\u060C \u067E\u0633 \u0641\u0648\u06A9\u0627\u0686\u06CC\u0627 \u0633\u0641\u0627\u0631\u0634 \u062F\u0647\u06CC\u062F \u0648 \u0631\u0627\u062D\u062A \u0628\u0627\u0634\u06CC\u062F.",
    source: "Google",
    sortOrder: 6
  }
];
const localizeItem = (item, locale) => {
  if (locale === "fa") {
    return {
      name: item.nameFa || item.name,
      description: item.descriptionFa || item.description
    };
  }
  return { name: item.name, description: item.description };
};
export {
  DIET_FILTER_KEYS,
  SEED_ITEMS,
  SEED_REVIEWS,
  SEED_SECTIONS,
  TAG_META,
  localizeItem
};
