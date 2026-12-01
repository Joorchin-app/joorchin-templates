import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const native = path.join(root, "joorchin-native");
const sourceCommit = execFileSync("git", ["-C", native, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const source = (file) => readFile(path.join(root, file), "utf8");
async function put(file, content) {
  const destination = path.join(native, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, content);
}
const shared = [
  ["src/lib/catalog.ts", "src/morrow/lib/catalog.js"],
  ["src/lib/catalog-fa.ts", "src/morrow/lib/catalog-fa.js"],
  ["src/lib/translations.ts", "src/morrow/lib/translations.js"],
  ["src/lib/info-pages.ts", "src/morrow/lib/info-pages.js"],
  ["src/components/language-provider.tsx", "src/morrow/components/language-provider.jsx"],
  ["src/components/storefront.tsx", "src/morrow/components/storefront.jsx"],
  ["src/components/info-content.tsx", "src/morrow/components/info-content.jsx"],
  ["src/app/not-found.tsx", "src/morrow/components/not-found.jsx"],
  ["src/app/page.tsx", "src/morrow/pages/HomeContent.jsx"],
  ["src/app/shop/shop-content.tsx", "src/morrow/pages/ShopContent.jsx"],
  ["src/app/product/[id]/product-detail.tsx", "src/morrow/pages/ProductDetail.jsx"],
  ["src/app/checkout/checkout-content.tsx", "src/morrow/pages/CheckoutContent.jsx"],
];
const catalog = await source("src/lib/catalog.ts");
const home = await source("src/app/page.tsx");
const globals = await source("src/app/globals.css");
const bilingual = await source("src/app/bilingual.css");
const photoIds = new Set([...catalog.matchAll(/photo\((\d+)/g)].map(match => match[1]));
for (const match of `${home}\n${globals}`.matchAll(/images\.pexels\.com\/photos\/(\d+)\//g)) photoIds.add(match[1]);
for (const name of ["dm-sans-OFL.txt", "playfair-display-OFL.txt", "vazirmatn-OFL.txt"]) await put(`public/fonts/${name}`, await source(`public/fonts/${name}`));
const assets = { sample: { file: "public/images/sample.png" } };
const ids = [...photoIds].sort();
for (let index = 0; index < ids.length; index += 4) {
  await Promise.all(ids.slice(index, index + 4).map(async id => {
    const file = `public/images/photo-${id}.jpg`;
    const destination = path.join(native, file);
    await mkdir(path.dirname(destination), { recursive: true });
    try { await access(destination); } catch {
      execFileSync("curl", ["--fail", "--location", "--silent", "--show-error", "--retry", "2", "--max-time", "45", `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`, "--output", destination]);
    }
    assets[`photo_${id}`] = { file };
  }));
}
for (const [input, output] of shared) {
  let code = await source(input);
  code = code.replace(/^"use client";\s*/m, "");
  code = code.replaceAll('from "next/link"', 'from "@/morrow/navigation"').replaceAll('from "next/navigation"', 'from "@/morrow/navigation"');
  for (const name of ["catalog", "catalog-fa", "translations", "info-pages", "newsletter"]) code = code.replaceAll(`"@/lib/${name}"`, `"@/morrow/lib/${name}"`);
  for (const name of ["language-provider", "storefront", "info-content"]) code = code.replaceAll(`"@/components/${name}"`, `"@/morrow/components/${name}"`);
  if (input.endsWith("catalog.ts")) {
    code = 'import { image } from "@/lib/images";\n' + code.replace(/const photo = [^\n]+;/, 'const photo = (id: number, _width = 1000) => image(`photo_${id}`);');
  }
  let imageImports = false;
  code = code.replace(/src="https:\/\/images\.pexels\.com\/photos\/(\d+)\/[^"\n]+"/g, (_, id) => { imageImports = true; return `src={image("photo_${id}")}`; });
  if (imageImports) code = 'import { image } from "@/lib/images";\n' + code;
  if (input.endsWith("shop-content.tsx")) {
    code = 'import { replacePath } from "@/morrow/navigation";\n' + code.replace('window.history.replaceState(null, "", ', "replacePath(");
  }
  const result = ts.transpileModule(code, { fileName: input, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.Preserve } });
  await put(output, `// Shared bilingual storefront; regenerate with node scripts/sync-joorchin.mjs at the workspace root.\n${result.outputText}`);
}
await put("src/morrow/navigation.jsx", `import { Link as RouterLink, useLocation } from "react-router-dom";
export default function Link({ href, ...props }) { return <RouterLink to={href} {...props} />; }
export function usePathname() { return useLocation().pathname; }
export function replacePath(target) {
  const base = import.meta.env.BASE_URL.replace(/\\/$/, "");
  window.history.replaceState(window.history.state, "", base + target);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
`);
await put("src/morrow/lib/newsletter.js", `import { createEntity } from "@/api/joorchin";
export async function subscribeToNewsletter(email, locale) {
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || email.length > 254) return "invalid";
  if (!import.meta.env.VITE_APP_ID) return "unavailable";
  try { await createEntity("newsletter", { email: email.trim().toLowerCase(), locale }); return "success"; }
  catch { return "error"; }
}
`);
await put("src/components/Layout.jsx", `import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LanguageProvider } from "@/morrow/components/language-provider";
import { StoreProvider } from "@/morrow/components/storefront";
import { image } from "@/lib/images";
export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    let attempts = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView();
      if (target || ++attempts >= 40) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return <div className="morrow-site" style={{ "--morrow-shop-image": 'url("' + image("photo_6963769") + '")' }}><LanguageProvider><StoreProvider>{children}</StoreProvider></LanguageProvider></div>;
}
`);
await put("src/pages/Home.jsx", 'export { default } from "@/morrow/pages/HomeContent";\n');
await put("src/pages/Shop.jsx", `import { useLocation } from "react-router-dom";
import { ShopContent } from "@/morrow/pages/ShopContent";
export default function Shop() { const { search } = useLocation(); return <ShopContent initialCategory={new URLSearchParams(search).get("category") || "All"} />; }
`);
await put("src/pages/Product/[id].jsx", `import { useParams } from "react-router-dom";
import { ProductDetail } from "@/morrow/pages/ProductDetail";
import { getProduct } from "@/morrow/lib/catalog";
import NotFound from "@/morrow/components/not-found";
export default function Product() { const { id } = useParams(); const product = getProduct(id); return product ? <ProductDetail key={product.id} product={product} /> : <NotFound />; }
`);
await put("src/pages/Checkout.jsx", 'export { CheckoutContent as default } from "@/morrow/pages/CheckoutContent";\n');
for (const name of ["Shipping", "Contact", "Faq"]) await put(`src/pages/${name}.jsx`, `import { InfoContent } from "@/morrow/components/info-content";\nexport default function ${name}() { return <InfoContent info="${name.toLowerCase()}" />; }\n`);
let css = globals.replaceAll('@import "./bilingual.css";', "").replaceAll('@import "tailwindcss";', "").replace(/@source[^;]+;/g, "");
css = css.replace(/url\('https:\/\/images\.pexels\.com\/photos\/\d+\/[^']+'\)/g, "var(--morrow-shop-image)");
await put("src/styles/site.css", `/* Site-owned storefront styles; protected platform styles remain unchanged. */\n${css}\n${bilingual}\nbody{line-height:1.5}\n`);
await put("joorchin/assets.json", JSON.stringify(assets, null, 2) + "\n");
const starterModels = JSON.parse(execFileSync("git", ["-C", native, "show", "HEAD:joorchin/models.json"], { encoding: "utf8" }));
await put("joorchin/models.json", JSON.stringify([...starterModels, {
  name: "newsletter",
  schemaDefinition: {
    label: "اعضای خبرنامه", description: "نشانی ایمیل و زبان انتخابی مشترکان خبرنامه مورو و ماس؛ اطلاعات تماس خصوصی است.",
    permissions: { create: { public: true }, read: {}, update: {}, delete: {} },
    properties: {
      email: { type: "string", minLength: 3, maxLength: 254, label: "نشانی ایمیل", description: "ایمیل واردشده توسط مشترک برای دریافت خبرنامه" },
      locale: { type: "string", enum: ["en", "fa"], label: "زبان", description: "زبان انتخابی مشترک: انگلیسی یا فارسی" },
    }, required: ["email", "locale"],
  },
}], null, 2) + "\n");
await put("STOREFRONT_INTEGRATION.md", `# Morrow & Moss — EN / FA native storefront\n\nBased on https://github.com/tahalahij/J-T at commit \`${sourceCommit}\`.\n\nThis directory is the actual native Joorchin React/Vite scaffold, not the Next.js preview. Protected files, vendored UI, SDKs, platform routing, pnpm lockfile and export validators are preserved. Only site-owned pages, components, styles, models, and asset declarations are authored.\n\n## Behavior\n\n- English/Persian switch, Persian typography, RTL, translated content and Persian/English catalog search.\n- Local browser cart; stable product/option identifiers survive language changes. All prices remain USD.\n- The catalog is illustrative static site content, not seeded commerce records. Reviews are labeled samples.\n- Checkout is a preview: no order creation, payment processing, or collection of shipping information. Ecommerce/payment plugins and merchant credentials are NOT configured or implied. Do not use generic entity models for orders or payments.\n- Newsletter uses the delivered visitor createEntity SDK and the canonical newsletter model. Writes are disabled without injected VITE_APP_ID. The page reports success only after the server confirms the write. No fake persistence or test identity is introduced.\n- The newsletter model allows public create only. Public read/update/delete are denied; email addresses are not exposed.\n- Every product/editorial photograph is a local, declared managed image resolved through image(). No fabricated destination asset IDs. Font assets and licenses come from the unchanged J-T scaffold.\n\n## Validate and deliver\n\npnpm install --frozen-lockfile --ignore-scripts\npnpm test\npnpm build\npnpm export:joorchin\npnpm export:bundle\n\nImport the generated source or full bundle into a native website app using a matching Joorchin importer. These local checks do not establish server acceptance, plugin setup, or live payment functionality. Required site identity and backend access are configured by Joorchin. Never place credentials in VITE variables.\n\n## Manual acceptance\n\nCheck EN and FA on mobile and desktop, reload to confirm preference, search both scripts, filter/sort, select product options and gallery images, add/change/remove cart lines, switch language with items in the cart, verify the disabled checkout, and verify newsletter error/unconfigured/success states against the destination backend.\n`);
await put("ASSET-SOURCES.md", `# Photograph sources\n\nProduct and editorial photography from Pexels; stored locally as JPEGs and declared in joorchin/assets.json.\n\n${ids.map(id => `- photo_${id}: https://www.pexels.com/photo/${id}/`).join("\n")}\n`);
console.log(`Synced ${shared.length} shared modules, 7 native routes, newsletter model and ${ids.length} declared images. J-T source: ${sourceCommit}`);
