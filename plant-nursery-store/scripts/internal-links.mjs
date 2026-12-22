import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { parse } from "@babel/parser";
import babelTraverse from "@babel/traverse";
import { matchPath } from "react-router-dom";
import {
  isPluginScaffoldPage,
  legacyPageRoutePath,
  pageRoutePath,
} from "../src/lib/page-routes.js";

function loadPluginRoutes(root) {
  const routes = [];
  const ecommerceFile = join(root, "src/api/plugins/ecommerce.js");
  if (existsSync(ecommerceFile)) {
    const src = readFileSync(ecommerceFile, "utf8");
    const m = src.match(/export const SHOP_ROUTES\s*=\s*(\{[\s\S]*?\});/);
    if (m) {
      try {
        const map = JSON.parse(m[1]);
        for (const value of Object.values(map)) {
          if (typeof value === "string" && value.startsWith("/")) routes.push(value);
        }
      } catch {
        // Ignore unparseable snapshots; fall back to page discovery.
      }
    }
  }
  const authFile = join(root, "src/api/plugins/auth.js");
  if (existsSync(authFile)) {
    const src = readFileSync(authFile, "utf8");
    for (const m of src.matchAll(/export const (?:AUTH_LOGIN_PATH|SITE_ADMIN_LOGIN_PATH)\s*=\s*["'](\/[^"']+)["']/g)) {
      routes.push(m[1]);
    }
  }
  return routes;
}

function linkPath(value) {
  const expression = value?.type === "JSXExpressionContainer" ? value.expression : value;
  let to;
  let label;
  if (expression?.type === "StringLiteral") {
    to = label = expression.value;
  } else if (expression?.type === "TemplateLiteral") {
    const parts = expression.quasis.map(({ value }) => value.cooked);
    if (!parts[0]?.match(/^\/[^/]/) ||
        expression.expressions.some((_, i) =>
          !parts[i]?.endsWith("/") || !/^(?:[/#?]|$)/.test(parts[i + 1] ?? ""))) {
      return null;
    }
    to = parts.join("__joorchin_route_parameter__");
    label = expression.quasis.map(({ value }) => value.raw).join("${…}");
  }
  if (!to?.startsWith("/") || to.startsWith("//")) return null;
  return { path: to.split(/[?#]/, 1)[0], label };
}

export function checkInternalLinks(root, protectedFiles = {}) {
  const files = readdirSync(join(root, "src"), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)).replaceAll("\\", "/"))
    .sort();
  const pages = files.flatMap((file) => {
    const path = pageRoutePath(file);
    return path ? [{ file, path, legacyPath: legacyPageRoutePath(file) }] : [];
  });
  // Mirror the native router's root promotion when there is no Home or Index.
  if (!pages.some(({ path }) => path === "/")) {
    const first = pages.find(({ file }) => !isPluginScaffoldPage(file));
    if (first) first.path = "/";
  }
  const routes = pages.flatMap(({ path, legacyPath }) => legacyPath ? [path, legacyPath] : [path]);
  const pluginRoutes = [...new Set([...routes, ...loadPluginRoutes(root)])];
  const errors = [];
  for (const file of files) {
    if (Object.hasOwn(protectedFiles, file) || file.startsWith("src/miniapp/") ||
        !/\.[jt]sx?$/.test(file) || /\.(?:test|spec|d)\.[jt]sx?$/.test(file)) continue;

    const ast = parse(readFileSync(join(root, file), "utf8"), {
      sourceType: "unambiguous",
      sourceFilename: file,
      plugins: [...(file.endsWith(".ts") ? [] : ["jsx"]), ...(/\.tsx?$/.test(file) ? ["typescript"] : [])],
    });
    babelTraverse.default(ast, {
      JSXOpeningElement({ node, scope }) {
        if (node.name.type !== "JSXIdentifier") return;
        const binding = scope.getBinding(node.name.name)?.path;
        if (!binding?.isImportSpecifier() || binding.node.imported.type !== "Identifier" ||
            !["Link", "NavLink"].includes(binding.node.imported.name) ||
            !["react-router-dom", "react-router"].includes(binding.parent.source.value)) return;

        const to = node.attributes.find((attribute) =>
          attribute.type === "JSXAttribute" && attribute.name.name === "to");
        const destination = linkPath(to?.value);
        if (destination && !routes.some((route) => matchPath(route, destination.path))) {
          errors.push(`${file}:${node.loc.start.line}: no native page matches Link destination ${destination.label}`);
        }
      },
      CallExpression({ node }) {
        if (node.callee.type !== "Identifier" || node.callee.name !== "pluginPath" || !node.arguments.length) return;
        const destination = linkPath(node.arguments[0]);
        if (destination && !pluginRoutes.some((route) => matchPath(route, destination.path))) {
          errors.push(`${file}:${node.loc.start.line}: no native or plugin route matches pluginPath("${destination.label}") — use SHOP_ROUTES / AUTH_LOGIN_PATH / SITE_ADMIN_LOGIN_PATH constants`);
        }
      },
    });
  }
  return errors;
}
