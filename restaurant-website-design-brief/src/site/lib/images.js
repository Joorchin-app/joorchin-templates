import { IMAGE_MANIFEST } from "@/site/config/images";
import { image as managedImage } from "@/lib/images";
export function image(key,options={}) {const entry=IMAGE_MANIFEST[key];if(!entry)throw new Error(`Unknown image key: ${key}`);if(entry.src){const url=new URL(entry.src);url.searchParams.set("auto","compress");url.searchParams.set("w",String(options.width??1200));return url.toString();}return managedImage(key,options);}
export const imageAlt=key=>IMAGE_MANIFEST[key].alt;
