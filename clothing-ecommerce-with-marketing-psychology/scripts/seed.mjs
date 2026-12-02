import "dotenv/config";
import { Client } from "pg";

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const q = async (text, params) => client.query(text, params);

const money = (n) => n;

/* ---------------------------- products ---------------------------- */
const products = [
  {
    slug: "ashgrove-double-face-overcoat",
    name: "Ashgrove Double-Face Overcoat",
    line: "Autumn Index No. 04",
    gender: "men",
    category: "outerwear",
    colorName: "Charcoal",
    colorHex: "#3A3A38",
    price: money(62000),
    compareAt: money(78000),
    badge: "Only a few left",
    featured: true,
    description:
      "A full-length overcoat cut from double-face Italian wool that needs no lining — the edges are hand-felled so there is nothing between you and the cloth. Straight through the body, dropped shoulder, two-way horn zip under a hidden placket.",
    story:
      "Milled at a family weave house in Biella that has run the same looms since 1924, the Ashgrove was cut for a winter spent walking. We removed the lining entirely so the coat would drape like a shirt and age like one too.",
    fit: "Oversized by design — take your usual size for a relaxed line, one down for a sharper shoulder. Model is 187cm and wears M.",
    fabric: "92% virgin wool, 8% cashmere. Double-face, 640g. Woven in Biella, Italy.",
    care: "Dry clean only. Brush with a soft clothes brush after wear. Store on a broad wooden hanger.",
    origin: "Made in Portugal",
    images: [
      { url: "/images/p-overcoat-1.jpg", alt: "Charcoal wool overcoat hanging on a plaster wall", caption: "Charcoal — front" },
      { url: "/images/p-overcoat-2.jpg", alt: "Close-up of the lapel, horn button and hand-felled edge", caption: "Hand-felled lapel" },
      { url: "/images/p-overcoat-3.jpg", alt: "Overcoat seen from behind in a daylit corridor", caption: "Worn — back" },
    ],
    sizes: [
      ["XS", 4],
      ["S", 8],
      ["M", 3],
      ["L", 6],
      ["XL", 2],
      ["XXL", 0],
    ],
  },
  {
    slug: "seraphine-bias-slip-dress",
    name: "Seraphine Bias Slip Dress",
    line: "Atelier Line",
    gender: "women",
    category: "dresses",
    colorName: "Ivory",
    colorHex: "#EFE7DA",
    price: money(34000),
    compareAt: money(42000),
    badge: "Price dropped",
    featured: false,
    description:
      "Cut on the true bias from 19-momme sandwashed silk so it falls without a single dart. Adjustable straps, a low cowl at the back, and a hem that moves half a beat behind you.",
    story:
      "The pattern is taken from a 1938 nightdress we found in a Lisbon flea market and re-graded across nine sizes. Bias cutting wastes a third of the cloth — we accept that.",
    fit: "True to size with a fluid drape. Between sizes, take the smaller — silk gives. Model is 175cm and wears S.",
    fabric: "100% sandwashed mulberry silk, 19 momme. Fabric woven in Como, Italy.",
    care: "Hand wash cold or dry clean. Line dry in shade. Warm iron on the reverse.",
    origin: "Made in Portugal",
    images: [
      { url: "/images/p-slip-dress.jpg", alt: "Ivory silk slip dress hanging against a cream wall", caption: "Ivory — full length" },
    ],
    sizes: [
      ["XS", 5],
      ["S", 11],
      ["M", 7],
      ["L", 4],
      ["XL", 2],
    ],
  },
  {
    slug: "meridian-merino-crewneck",
    name: "Meridian Merino Crewneck",
    line: "Everyday Index",
    gender: "men",
    category: "knitwear",
    colorName: "Oatmeal",
    colorHex: "#D9CFBC",
    price: money(18500),
    compareAt: null,
    badge: null,
    featured: false,
    description:
      "An 18.5-micron merino crew knitted at 12 gauge — fine enough to wear under a jacket, substantial enough to be the whole outfit. Fully fashioned seams, ribbed neck that holds its shape.",
    story:
      "Knitted in a mill in Hawick on the Scottish borders, where the soft water is the reason the yarn comes out this soft.",
    fit: "True to size. Slim through the body with regular sleeve length.",
    fabric: "100% extra-fine merino wool, 18.5 micron. 12 gauge. Yarn spun in Italy.",
    care: "Machine wash on wool cycle, cold. Dry flat. Do not tumble dry.",
    origin: "Made in Scotland",
    images: [
      { url: "/images/p-merino-crew.jpg", alt: "Folded oatmeal merino crewneck on an oak surface", caption: "Oatmeal — folded" },
    ],
    sizes: [
      ["S", 9],
      ["M", 14],
      ["L", 12],
      ["XL", 6],
      ["XXL", 3],
    ],
  },
  {
    slug: "marlowe-wide-leg-trouser",
    name: "Marlowe Wide-Leg Trouser",
    line: "Tailoring",
    gender: "women",
    category: "tailoring",
    colorName: "Chocolate",
    colorHex: "#4A342A",
    price: money(24500),
    compareAt: money(29500),
    badge: null,
    featured: false,
    description:
      "A high-waisted trouser with a single pressed crease and a leg that falls straight from the hip. Wool with enough body to hold the line all day, and a hidden side zip so the front stays clean.",
    story:
      "Drafted from our tailor's own block, refined over four seasons and 60 fit sessions.",
    fit: "High rise, true to size through the waist. Inseam 78cm — we hem free of charge.",
    fabric: "98% virgin wool, 2% elastane. Mid-weight tropical weave. Woven in England.",
    care: "Dry clean. Press with a cloth on medium heat.",
    origin: "Made in Romania",
    images: [
      { url: "/images/p-trouser.jpg", alt: "Chocolate wide-leg trousers hung from a clip hanger", caption: "Chocolate — hung" },
    ],
    sizes: [
      ["24", 6],
      ["25", 9],
      ["26", 12],
      ["27", 8],
      ["28", 10],
      ["30", 4],
      ["32", 2],
    ],
  },
  {
    slug: "halyard-washed-linen-shirt",
    name: "Halyard Washed Linen Shirt",
    line: "Summer Index",
    gender: "men",
    category: "shirting",
    colorName: "Washed Indigo",
    colorHex: "#3E4C63",
    price: money(14500),
    compareAt: money(18000),
    badge: "Final markdown",
    featured: false,
    description:
      "Garment-washed European flax so it arrives soft and rumpled rather than crisp. Cut a touch wider through the body with a camp collar that sits flat without a tie.",
    story:
      "Flax grown in Normandy, woven in Lithuania, washed twice before it ever reaches you.",
    fit: "Relaxed fit. Take your usual size; size down for a neater line.",
    fabric: "100% European linen, 190g. Garment washed.",
    care: "Machine wash warm. Tumble low or line dry. Embrace the creases.",
    origin: "Made in Lithuania",
    images: [
      { url: "/images/p-linen-shirt.jpg", alt: "Washed indigo linen shirt on a wooden hanger", caption: "Washed Indigo — hung" },
    ],
    sizes: [
      ["S", 7],
      ["M", 13],
      ["L", 5],
      ["XL", 3],
      ["XXL", 1],
    ],
  },
  {
    slug: "kestrel-leather-tote",
    name: "Kestrel Leather Tote",
    category: "accessories",
    line: "Objects",
    gender: "women",
    colorName: "Cognac",
    colorHex: "#8A4B2A",
    price: money(39500),
    compareAt: null,
    badge: null,
    featured: false,
    description:
      "Vegetable-tanned shoulder tote with a rolled top handle, an unlined interior and a base that stands up on its own. It will darken where you hold it — that is the point.",
    story:
      "Cut and burnished by a four-person workshop outside Florence using tannery leather that takes eight weeks to make.",
    fit: "One size. Fits a 15\" laptop, a folder and a bottle. Handle drop 26cm.",
    fabric: "Full-grain vegetable-tanned cowhide, 2.2mm. Brass hardware.",
    care: "Wipe with a dry cloth. Condition twice a year. Keep away from prolonged rain.",
    origin: "Made in Italy",
    images: [
      { url: "/images/p-tote.jpg", alt: "Cognac leather tote standing on an oak plinth", caption: "Cognac — standing" },
    ],
    sizes: [["One size", 6]],
  },
  {
    slug: "ines-cashmere-cardigan",
    name: "Ines Cashmere Cardigan",
    line: "Atelier Line",
    gender: "women",
    category: "knitwear",
    colorName: "Heather Grey",
    colorHex: "#B7B2AA",
    price: money(31000),
    compareAt: money(36000),
    badge: null,
    featured: false,
    description:
      "An oversized two-ply cashmere cardigan with a shawl collar and corozo buttons — the one you reach for in every season that is not summer.",
    story:
      "Knitted from Grade-A Mongolian cashmere in a mill that has supplied the same fibre for thirty years.",
    fit: "Oversized. Take your usual size for a slouch, one down to wear it as a layer.",
    fabric: "100% Grade-A cashmere, 2-ply, 7 gauge.",
    care: "Hand wash cold or dry clean. Dry flat. Fold, never hang.",
    origin: "Made in Scotland",
    images: [
      { url: "/images/p-cardigan.jpg", alt: "Heather grey cashmere cardigan draped over a chair", caption: "Heather — draped" },
    ],
    sizes: [
      ["XS", 4],
      ["S", 10],
      ["M", 8],
      ["L", 5],
      ["XL", 2],
    ],
  },
];

/* ---------------------------- reviews ---------------------------- */
const reviewsBySlug = {
  "ashgrove-double-face-overcoat": [
    ["Daniel R.", "Portland, OR", 5, "The last coat I will buy for a while", "Four weeks of daily wear and the shoulders still look cut. The hand-felled edges are the tell — no lining means nothing to bunch up. I went one size down from my usual and it is exactly the silhouette in the photos.", "Runs large", true, 41],
    ["Marcus T.", "Chicago, IL", 5, "Heavy in the best way", "640g is not a light coat and that is why it works. Wind does not get through it. Took two days to get used to the weight, now I forget it is there.", "True to size", true, 27],
    ["Yusuf A.", "Brooklyn, NY", 4, "Superb cloth, sleeves slightly long", "The wool is genuinely exceptional for the money. I am 5'9\" and had the sleeves shortened for $35 — worth it. Docked one star only because the first week shed a little on my lapel.", "Runs large", true, 19],
    ["Erik L.", "Seattle, WA", 5, "Charcoal reads almost black indoors", "Beautiful depth of colour. Works over a knit or under nothing at all. Compliments every time.", "True to size", false, 8],
    ["Tom H.", "Austin, TX", 4, "Runs large — sized down and it is perfect", "Followed the fit note, went from L to M, and it is right. If you are between sizes take the smaller.", "Runs large", true, 12],
  ],
  "seraphine-bias-slip-dress": [
    ["Amara O.", "Atlanta, GA", 5, "The drape is unreal", "Bias cut is not a marketing word here — it moves with you. Wore it to a wedding with the wool coat over it and did not take the coat off once.", "True to size", true, 33],
    ["Priya S.", "Jersey City, NJ", 5, "Silk that does not feel fragile", "19 momme makes all the difference. Opaque enough, and the sandwash means it does not show every crease.", "True to size", true, 21],
    ["Claire B.", "Denver, CO", 4, "Straps need a tweak", "Perfect length on me at 5'7\". The adjustable straps are fiddly the first time, fine after that.", "Runs large", true, 9],
    ["Nina K.", "Minneapolis, MN", 5, "Third purchase from this line", "I own it in ivory and just ordered the black. Between sizes I took the smaller as advised.", "Runs small", false, 6],
  ],
  "meridian-merino-crewneck": [
    ["James W.", "Boston, MA", 5, "Lives under a jacket every day", "No itch, no pilling after two months, and the neck has not stretched. Exactly what an 18.5 micron should feel like.", "True to size", true, 24],
    ["Owen D.", "Nashville, TN", 4, "Great, but order up if broad", "I am 44\" chest and the L is close-fitting. XL would have been better. Fabric is outstanding.", "Runs small", true, 15],
    ["Ravi M.", "San Jose, CA", 5, "Worth triple what I paid for my last merino", "Washed it on wool cycle six times, still looks new.", "True to size", false, 7],
  ],
  "marlowe-wide-leg-trouser": [
    ["Sofia M.", "New York, NY", 5, "The crease holds at 6pm", "I sit for nine hours and the line is still pressed. Waist is high exactly where it should be.", "True to size", true, 29],
    ["Hannah P.", "Seattle, WA", 4, "Needed hemming, they do it free", "At 5'4\" they pooled. Sent them back for the free hem, back in nine days. Worth it for the cut.", "Runs large", true, 17],
    ["Lena F.", "Miami, FL", 5, "Chocolate goes with everything", "Bought the 26 after measuring — true to the chart. Fabric has more stretch than I expected.", "True to size", false, 5],
  ],
  "halyard-washed-linen-shirt": [
    ["Caleb N.", "Charleston, SC", 5, "Arrived soft, no breaking-in period", "Wore it on a 90 degree day and forgot I had it on. The camp collar sits flat without trying.", "True to size", true, 18],
    ["Diego V.", "Phoenix, AZ", 4, "Indigo fades fast — I like it", "After six washes it has lightened noticeably. If you want it to stay dark, wash cold and inside out.", "Runs large", true, 11],
    ["Ben S.", "Brooklyn, NY", 5, "Best linen at this price", "Slubby texture, proper weight, no transparency.", "True to size", false, 4],
  ],
  "kestrel-leather-tote": [
    ["Grace H.", "San Francisco, CA", 5, "Already darkening where I hold it", "Six weeks in and the handles are two shades deeper. It looks better every month. Fits my 15\" laptop with room.", "One size", true, 22],
    ["Alexis T.", "Chicago, IL", 4, "Heavier than expected", "That is the full-grain leather, not a flaw — but know it before you carry it all day. Structure is superb.", "One size", true, 13],
    ["Mira J.", "Austin, TX", 5, "Nothing to line, nothing to break", "Unlined interior means no lining to tear. Beautiful burnished edges.", "One size", false, 6],
  ],
  "ines-cashmere-cardigan": [
    ["Elise W.", "Philadelphia, PA", 5, "Two-ply is the whole story", "Substantial, not thin. Shawl collar holds its shape after washing.", "Oversized", true, 26],
    ["Rosa G.", "Seattle, WA", 4, "Sized down, glad I did", "Usual S was too slouchy even for me. XS is the layering piece I wanted.", "Runs large", true, 14],
    ["Julia A.", "Toronto, ON", 5, "The corozo buttons are a nice touch", "Details feel considered. Heather grey is warmer than it looks.", "Oversized", false, 5],
  ],
};

/* ---------------------------- orders (social proof) ---------------------------- */
const buyers = [
  ["Maya R.", "Austin, TX"], ["Jordan P.", "Brooklyn, NY"], ["Elena V.", "Chicago, IL"],
  ["Chris B.", "Seattle, WA"], ["Noor H.", "Jersey City, NJ"], ["Sam D.", "Denver, CO"],
  ["Tara M.", "Boston, MA"], ["Luis F.", "Miami, FL"], ["Ada K.", "Minneapolis, MN"],
  ["Rob T.", "Nashville, TN"], ["Ivy L.", "San Francisco, CA"], ["Omar S.", "Phoenix, AZ"],
  ["Kate W.", "Portland, OR"], ["Nils E.", "New York, NY"], ["Zoe C.", "Charleston, SC"],
  ["Hugo A.", "San Jose, CA"], ["Ruth N.", "Philadelphia, PA"], ["Kai J.", "Los Angeles, CA"],
];

const orderPlan = [
  ["ashgrove-double-face-overcoat", "M", 62000, 1],
  ["ashgrove-double-face-overcoat", "L", 62000, 1],
  ["ashgrove-double-face-overcoat", "S", 62000, 1],
  ["meridian-merino-crewneck", "M", 18500, 2],
  ["seraphine-bias-slip-dress", "S", 34000, 1],
  ["seraphine-bias-slip-dress", "M", 34000, 1],
  ["marlowe-wide-leg-trouser", "26", 24500, 1],
  ["halyard-washed-linen-shirt", "L", 14500, 1],
  ["kestrel-leather-tote", "One size", 39500, 1],
  ["ines-cashmere-cardigan", "S", 31000, 1],
  ["ashgrove-double-face-overcoat", "XL", 62000, 1],
  ["meridian-merino-crewneck", "L", 18500, 1],
  ["seraphine-bias-slip-dress", "XS", 34000, 1],
  ["marlowe-wide-leg-trouser", "28", 24500, 1],
  ["halyard-washed-linen-shirt", "M", 14500, 2],
  ["ines-cashmere-cardigan", "M", 31000, 1],
  ["kestrel-leather-tote", "One size", 39500, 1],
  ["meridian-merino-crewneck", "XL", 18500, 1],
];

/* ---------------------------- run ---------------------------- */
const run = async () => {
  await q("BEGIN");
  try {
    await q("DELETE FROM order_items");
    await q("DELETE FROM orders");
    await q("DELETE FROM cart_items");
    await q("DELETE FROM carts");
    await q("DELETE FROM reviews");
    await q("DELETE FROM wishlist_items");
    await q("DELETE FROM product_images");
    await q("DELETE FROM product_variants");
    await q("DELETE FROM products");
    await q("DELETE FROM subscribers");
    await q("DELETE FROM discount_codes");

    const productIds = {};
    for (const p of products) {
      const res = await q(
        `INSERT INTO products (slug,name,line,gender,category,color_name,color_hex,price,compare_at,description,story,fit,fabric,care,origin,badge,featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17) RETURNING id`,
        [p.slug, p.name, p.line, p.gender, p.category, p.colorName, p.colorHex, p.price, p.compareAt,
         p.description, p.story, p.fit, p.fabric, p.care, p.origin, p.badge, p.featured],
      );
      const id = res.rows[0].id;
      productIds[p.slug] = id;
      for (let i = 0; i < p.images.length; i++) {
        const im = p.images[i];
        await q(
          `INSERT INTO product_images (product_id,url,alt,caption,sort_order) VALUES ($1,$2,$3,$4,$5)`,
          [id, im.url, im.alt, im.caption, i],
        );
      }
      for (const [size, stock] of p.sizes) {
        await q(
          `INSERT INTO product_variants (product_id,size,sku,stock) VALUES ($1,$2,$3,$4)`,
          [id, size, `${p.slug.slice(0, 3).toUpperCase()}-${size.replace(/\s/g, "")}-${id}`, stock],
        );
      }
      const rv = reviewsBySlug[p.slug] || [];
      for (const [author, location, rating, title, body, fit, verified, helpful] of rv) {
        const daysAgo = 6 + Math.floor(Math.random() * 240);
        await q(
          `INSERT INTO reviews (product_id,author,location,rating,title,body,fit,verified,helpful,created_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9, now() - ($10 || ' days')::interval)`,
          [id, author, location, rating, title, body, fit, verified, helpful, daysAgo],
        );
      }
    }

    // discount codes
    await q(`INSERT INTO discount_codes (code,percent_off,min_spend,active) VALUES ('FIRST10',10,0,true)`);
    await q(`INSERT INTO discount_codes (code,percent_off,min_spend,active) VALUES ('JOURNAL20',20,30000,true)`);

    // subscribers
    for (const e of ["lena@example.com", "marcus@example.com", "sofia@example.com"]) {
      await q(`INSERT INTO subscribers (email,source) VALUES ($1,'footer') ON CONFLICT (email) DO NOTHING`, [e]);
    }

    // orders across the last 7 days
    for (let i = 0; i < orderPlan.length; i++) {
      const [slug, size, price, qty] = orderPlan[i];
      const [name, city] = buyers[i];
      const daysAgo = Math.floor(Math.random() * 7);
      const hoursAgo = Math.floor(Math.random() * 20);
      const id = `JT-${(7431 + i * 137).toString(36).toUpperCase()}${i}`;
      const subtotal = price * qty;
      const image = products.find((p) => p.slug === slug).images[0].url;
      await q(
        `INSERT INTO orders (id,email,name,address1,city,postcode,country,shipping_method,shipping_cost,subtotal,total,created_at)
         VALUES ($1,$2,$3,$4,$5,'00000','United States','standard',0,$6,$7, now() - ($8 || ' days + ' || $9 || ' hours')::interval)`,
        [id, `${name.toLowerCase().replace(/[^a-z]/g, ".")}@example.com`, name, `${100 + i} Mercer Street`, city,
         subtotal, subtotal, daysAgo, hoursAgo],
      );
      await q(
        `INSERT INTO order_items (order_id,product_id,name,size,price,qty,image) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [id, productIds[slug], products.find((p) => p.slug === slug).name, size, price, qty, image],
      );
      // 1 in 3 orders also carries an accessory
      if (i % 3 === 0) {
        await q(
          `INSERT INTO order_items (order_id,product_id,name,size,price,qty,image) VALUES ($1,$2,$3,'One size',39500,1,$4)`,
          [id, productIds["kestrel-leather-tote"], "Kestrel Leather Tote", "/images/p-tote.jpg"],
        );
        await q(`UPDATE orders SET subtotal = subtotal + 39500, total = total + 39500 WHERE id = $1`, [id]);
      }
    }

    await q("COMMIT");
    console.log("seeded", products.length, "products,", orderPlan.length, "orders");
  } catch (err) {
    await q("ROLLBACK");
    throw err;
  } finally {
    await client.end();
  }
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
