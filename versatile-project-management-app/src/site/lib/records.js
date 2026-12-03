import {listEntities,createEntity,updateEntity,deleteEntity,getEntity} from "@/api/joorchin";
export function configured() {if(!import.meta.env.VITE_APP_ID)throw new Error("Import this template into a Joorchin app and sign in before loading private workspace data.");}
export const normalize=row=>({...row,id:row._id ?? row.id,createdAt:row.created_at ?? row.createdAt});
export async function list(model,filter={}) {configured();const rows=await listEntities(model,{filter,limit:1000});return Array.from(rows,normalize);}
export async function get(model,id) {configured();return normalize(await getEntity(model,String(id)));}
export async function create(model,data) {configured();return normalize(await createEntity(model,Object.fromEntries(Object.entries(data).filter(([,v])=>v!==undefined && v!==null))));}
export async function update(model,id,data) {configured();return normalize(await updateEntity(model,String(id),data));}
export async function remove(model,id) {configured();return deleteEntity(model,String(id));}
export const refresh=()=>window.dispatchEvent(new Event("site:refresh"));

