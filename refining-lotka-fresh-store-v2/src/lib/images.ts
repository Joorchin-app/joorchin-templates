import declaredAssets from "../../joorchin/assets.json";
import importedAssets from "../joorchin-assets.generated.json";
import { appId, asset, getClient } from "./joorchin";

type ImageOptions = Parameters<ReturnType<typeof getClient>["assets"]>[1];

/** Stable image keys resolve locally before import and through the asset SDK after import. */
export function image(key: keyof typeof declaredAssets | string, options?: ImageOptions): string {
  const declared = declaredAssets as Record<string, { file: string }>;
  if (!Object.prototype.hasOwnProperty.call(declared, key)) throw new Error(`Unknown image key: ${key}`);
  if (!appId) return asset(declared[key].file.slice("public/".length));
  const managed = importedAssets as { appId: string | null; assets: Record<string, string> };
  if (managed.appId !== appId || !Object.prototype.hasOwnProperty.call(managed.assets, key)) {
    throw new Error(`Image ${key} has not been imported for this Joorchin app`);
  }
  return getClient().assets(managed.assets[key], options);
}

/** The database stores portable image keys, never a preview URL or another app's ID. */
export function photo(value: string) {
  if (value.startsWith("lotka:")) return image(value.slice(6));
  if (value.startsWith("asset:")) return getClient().assets(value.slice(6));
  return value;
}
