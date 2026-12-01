export type MenuItem = {
  id: number;
  slug: string;
  sectionSlug: string;
  name: string;
  description: string;
  nameFa?: string;
  descriptionFa?: string;
  priceCents: number;
  tags: string[];
  signature: boolean;
  available: boolean;
  sortOrder: number;
};

export type MenuSection = {
  slug: string;
  title: string;
  blurb: string;
  titleFa?: string;
  blurbFa?: string;
  sortOrder: number;
  items: MenuItem[];
};

export type MenuBundle = MenuSection[];

export const DIET_FILTERS = [
  { key: "all", label: "Everything" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "vegan", label: "Vegan" },
  { key: "gluten-free", label: "Gluten-free" },
  { key: "spicy", label: "Spicy" },
] as const;

export const TAG_META: Record<string, { short: string; label: string; tone: string }> = {
  vegetarian: { short: "V", label: "Vegetarian", tone: "olive" },
  vegan: { short: "VG", label: "Vegan", tone: "olive" },
  "gluten-free": { short: "GF", label: "Gluten-free", tone: "sage" },
  spicy: { short: "SP", label: "Spicy", tone: "terracotta" },
  nut: { short: "N", label: "Contains nuts", tone: "clay" },
  raw: { short: "RAW", label: "Raw / crudo", tone: "bark" },
};

let counter = 0;
const item = (
  sectionSlug: string,
  slug: string,
  name: string,
  description: string,
  priceCents: number,
  tags: string[] = [],
  signature = false,
): MenuItem => ({
  id: ++counter,
  slug,
  sectionSlug,
  name,
  description,
  priceCents,
  tags,
  signature,
  available: true,
  sortOrder: counter,
});

export const SEED_SECTIONS: Array<{ slug: string; title: string; blurb: string; sortOrder: number }> = [
  {
    slug: "hearth",
    title: "From the Hearth",
    blurb: "Small plates finished in the embers — most arrive within minutes of the fire.",
    sortOrder: 1,
  },
  {
    slug: "bread",
    title: "Wood-Oven Breads",
    blurb: "Baked at dawn in our 900° stone oven and served with cultured butter or our ember oil.",
    sortOrder: 2,
  },
  {
    slug: "pasta",
    title: "Handmade Pasta",
    blurb: "Rolled and cut in-house every afternoon. Half-portions available on request.",
    sortOrder: 3,
  },
  {
    slug: "fire",
    title: "Cooked Over Fire",
    blurb: "Whole animals, day-boat fish and hearth-roasted vegetables from the wood grill.",
    sortOrder: 4,
  },
  {
    slug: "garden",
    title: "Garden & Sides",
    blurb: "Produce from Sauvie Island farms, picked the morning we serve it.",
    sortOrder: 5,
  },
  {
    slug: "dessert",
    title: "Wood-Oven Desserts",
    blurb: "Order these when you order your mains — the oven does the rest.",
    sortOrder: 6,
  },
];

export const SEED_ITEMS: MenuItem[] = [
  // From the Hearth
  item(
    "hearth",
    "ember-charred-leeks",
    "Ember-Charred Leeks",
    "Hazelnut romesco, brown butter crumb, chive oil.",
    1450,
    ["vegetarian"],
  ),
  item(
    "hearth",
    "wood-fired-oysters",
    "Wood-Fired Oysters",
    "Six Willapa Bay oysters, smoked chili butter, pickled shallot.",
    2100,
    ["spicy"],
    true,
  ),
  item(
    "hearth",
    "hearth-burrata",
    "Hearth Burrata",
    "Blistered sungold tomatoes, basil oil, grilled levain.",
    1850,
    ["vegetarian"],
  ),
  item(
    "hearth",
    "smoked-beet-carpaccio",
    "Smoked Beet Carpaccio",
    "Whipped goat cheese, candied walnut, sherry gastrique.",
    1600,
    ["vegetarian", "gluten-free", "nut"],
  ),
  item(
    "hearth",
    "ember-roasted-marrow",
    "Roasted Bone Marrow",
    "Parsley salad, ember salt, grilled sourdough.",
    1900,
    ["gluten-free"],
    true,
  ),
  item("hearth", "charred-shishito", "Charred Shishitos", "Togarashi, lime, flaky salt.", 1100, ["vegan", "gluten-free", "spicy"]),

  // Bread
  item(
    "bread",
    "hearth-sourdough",
    "Hearth Sourdough",
    "Whole loaf, 48-hour ferment, cultured butter, ember oil.",
    1200,
    ["vegan"],
    true,
  ),
  item(
    "bread",
    "flatbread-whipped-ricotta",
    "Flatbread · Whipped Ricotta",
    "Hot honey, thyme, cracked pepper.",
    1700,
    ["vegetarian"],
  ),
  item(
    "bread",
    "flatbread-crimini",
    "Flatbread · Wild Mushroom",
    "Crimini, taleggio, rosemary, black garlic.",
    1900,
    ["vegetarian"],
  ),
  item("bread", "focaccia", "Rosemary Focaccia", "Olive oil, flaky salt — half pan.", 950, ["vegan"]),

  // Pasta
  item(
    "pasta",
    "cacio-e-pepe",
    "Tonnarelli Cacio e Pepe",
    "Aged pecorino, toasted black pepper, nothing else.",
    2200,
    ["vegetarian"],
    true,
  ),
  item(
    "pasta",
    "squid-ink-tagliatelle",
    "Squid Ink Tagliatelle",
    "Dungeness crab, calabrian chili, bottarga, lemon.",
    3400,
    ["spicy"],
  ),
  item(
    "pasta",
    "brown-butter-ravioli",
    "Brown Butter Ravioli",
    "Delicata squash, sage, amaretti crumb, parmigiano.",
    2700,
    ["vegetarian", "nut"],
  ),
  item(
    "pasta",
    "ragu-pappardelle",
    "Braised Lamb Pappardelle",
    "Shoulder braised six hours over embers, mint, pecorino.",
    3100,
    [],
    true,
  ),
  item(
    "pasta",
    "aglio-olio",
    "Aglio, Olio & Peperoncino",
    "Slow-toasted garlic, chili, parsley — add an egg for $3.",
    2000,
    ["vegan", "spicy"],
  ),

  // Fire
  item(
    "fire",
    "dry-aged-ribeye",
    "Dry-Aged Ribeye",
    "45-day aged, ember-roasted bone marrow, charred allium, jus.",
    6800,
    ["gluten-free"],
    true,
  ),
  item(
    "fire",
    "whole-branzino",
    "Whole Roasted Branzino",
    "Salt-crusted, fennel pollen, preserved lemon, salsa verde.",
    4600,
    ["gluten-free"],
  ),
  item(
    "fire",
    "half-chicken",
    "Half Hearth Chicken",
    "Brined 24 hours, ember jus, charred lemon, chicken fat potatoes.",
    3600,
    ["gluten-free"],
  ),
  item(
    "fire",
    "pork-chop",
    "Smoked Pork Chop",
    "Applewood smoke, burnt apple mostarda, watercress.",
    4100,
    ["gluten-free"],
  ),
  item(
    "fire",
    "cauliflower-steak",
    "Whole Roasted Cauliflower",
    "Tahini, pomegranate, dukkah, herb salad.",
    2800,
    ["vegan", "gluten-free", "nut"],
  ),

  // Garden
  item(
    "garden",
    "little-gems",
    "Little Gems",
    "Green goddess, radish, pickled shallot.",
    1300,
    ["vegetarian", "gluten-free"],
  ),
  item(
    "garden",
    "ember-potatoes",
    "Ember Potatoes",
    "Cooked in the coals, rosemary salt, garlic aioli.",
    1200,
    ["vegetarian", "gluten-free"],
    true,
  ),
  item(
    "garden",
    "heirloom-tomatoes",
    "Heirloom Tomatoes",
    "Strawberry balsamic, basil, olive oil, sea salt.",
    1400,
    ["vegan", "gluten-free"],
  ),
  item("garden", "charred-broccolini", "Charred Broccolini", "Chili, garlic, lemon zest.", 1200, ["vegan", "gluten-free", "spicy"]),
  item(
    "garden",
    "beet-salad",
    "Beet & Farro Salad",
    "Pickled mustard seed, feta, mint, cider vinaigrette.",
    1550,
    ["vegetarian"],
  ),

  // Dessert
  item(
    "dessert",
    "olive-oil-cake",
    "Olive Oil Cake",
    "Roasted stone fruit, mascarpone, ember honey.",
    1300,
    ["vegetarian"],
    true,
  ),
  item(
    "dessert",
    "burnt-basque-cheesecake",
    "Burnt Basque Cheesecake",
    "Wood-oven caramelised top, macerated berries.",
    1400,
    ["vegetarian", "gluten-free"],
  ),
  item("dessert", "dark-chocolate-tart", "Dark Chocolate Tart", "Smoked salt, crème fraîche.", 1350, ["vegetarian"]),
  item(
    "dessert",
    "affogato",
    "Affogato al Fuoco",
    "Vanilla gelato, ember-roasted espresso, amaretti.",
    1100,
    ["vegetarian", "nut"],
  ),
];

export const SEED_REVIEWS = [
  {
    author: "Marguerite D.",
    meta: "Anniversary dinner · Regular since 2018",
    rating: 5,
    body: "We have eaten here maybe forty times and the ribeye has never once been off. The room smells like woodsmoke and bread, the servers remember your name, and the wine list is priced like they actually want you to drink it.",
    source: "Google",
    sortOrder: 1,
  },
  {
    author: "Tobias R.",
    meta: "Party of six, Saturday",
    rating: 5,
    body: "Booked for my father's 70th and they sat us by the hearth without being asked. The whole branzino came out crackling, they deboned it tableside, and the burnt Basque cheesecake silenced a table of six loud people. Worth every dollar.",
    source: "Google",
    sortOrder: 2,
  },
  {
    author: "Priya N.",
    meta: "Gluten-free diner",
    rating: 5,
    body: "Finally a fire kitchen that treats gluten-free like a menu and not an apology. Half the menu is already GF, the kitchen changed gloves without a fuss, and the ember potatoes are the best thing I ate all year.",
    source: "Yelp",
    sortOrder: 3,
  },
  {
    author: "Cormac & Elise",
    meta: "Visiting from Dublin",
    rating: 5,
    body: "Walked in on a Tuesday with no booking and got two seats at the hearth counter. Watching the chef work that fire is the whole show. The cacio e pepe alone justified the flight.",
    source: "Tripadvisor",
    sortOrder: 4,
  },
  {
    author: "Dana Whitfield",
    meta: "Portland Monthly reader poll",
    rating: 5,
    body: "The most confident cooking in the city. Nothing on the plate needs explaining — smoke, salt, acid, and whatever the farms sent that morning.",
    source: "Press",
    sortOrder: 5,
  },
  {
    author: "Jonah P.",
    meta: "Weeknight regular",
    rating: 4,
    body: "Go early or go late. Peak hours on a Friday the room is loud and the flatbread takes a while — but you are here to sit by a fire, so order the focaccia and settle in.",
    source: "Google",
    sortOrder: 6,
  },
];
