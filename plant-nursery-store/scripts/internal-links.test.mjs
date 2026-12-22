import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { checkInternalLinks } from "./internal-links.mjs";

function check(files, protectedFiles) {
  const root = mkdtempSync(join(tmpdir(), "joorchin-link-check-"));
  try {
    for (const [file, content] of Object.entries(files)) {
      const path = join(root, "src", file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, content);
    }
    return checkInternalLinks(root, protectedFiles);
  } finally {
    rmSync(root, { force: true, recursive: true });
  }
}

test("reports a plural detail link when the route folder is singular", () => {
  const files = {
    "pages/Home.jsx": "",
    "pages/Projects/Index.jsx": "",
    "pages/Project/[id].jsx": "",
    "components/ProjectCard.jsx": 'import { Link } from "react-router-dom"; <Link to={`/projects/${project.id}`} />;',
  };
  assert.deepEqual(check(files), [
    "src/components/ProjectCard.jsx:1: no native page matches Link destination /projects/${…}",
  ]);
  files["components/ProjectCard.jsx"] = files["components/ProjectCard.jsx"].replace("/projects/", "/project/");
  assert.deepEqual(check(files), []);
});

test("supports the promoted root, legacy paths and opaque or external destinations", () => {
  assert.deepEqual(check({
    "pages/AboutUs.jsx": "",
    "pages/ContactForm.jsx": "",
    "components/Navigation.tsx": `
      import { NavLink as Item } from "react-router-dom";
      export const nav = <><Item to="/" /><Item to="/contact-form?from=nav" />
        <Item to={"/contactform#start"} /><Item to={derived} /><Item to="../relative" />
        <Item to="//example.com" /><Item to="https://example.com" /></>;
    `,
    "miniapp/Navigation.jsx": 'import { Link } from "react-router-dom"; <Link to="/own-route" />;',
    "platform.jsx": 'import { Link } from "react-router-dom"; <Link to="/installed-by-a-plugin" />;',
  }, { "src/platform.jsx": "protected" }), []);
});

test("validates literal pluginPath() targets against SHOP_ROUTES and auth path constants", () => {
  const files = {
    "api/plugins/ecommerce.js": 'export const SHOP_ROUTES = {"account":"/shop/account","cardToCard":"/shop/card-to-card/:authority"};',
    "api/plugins/auth.js": 'export const AUTH_LOGIN_PATH = "/auth/login";\nexport const SITE_ADMIN_LOGIN_PATH = "/admin/login";',
    "pages/Home.jsx": "",
    "components/Header.jsx": '<><a href={pluginPath("/account")} /><a href={pluginPath("/shop/account")} /><a href={pluginPath(SHOP_ROUTES.account)} /><a href={pluginPath("/admin/login")} /><a href={pluginPath(`/shop/card-to-card/${auth}`)} /></>;',
  };
  assert.deepEqual(check(files), [
    'src/components/Header.jsx:1: no native or plugin route matches pluginPath("/account") — use SHOP_ROUTES / AUTH_LOGIN_PATH / SITE_ADMIN_LOGIN_PATH constants',
  ]);
});
