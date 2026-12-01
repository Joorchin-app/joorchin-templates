import declared from "../../joorchin/assets.json";

/** Local-runtime adaptation of tahalahij/J-T's named image registry. */
export function image(key: keyof typeof declared): string {
  if (!Object.prototype.hasOwnProperty.call(declared, key)) {
    throw new Error(`Unknown image key: ${key}`);
  }
  return `/${declared[key].file.replace(/^public\//, "")}`;
}

export type ImageKey = keyof typeof declared;
