import {listEntities as sdkList,createEntity as sdkCreate,updateEntity as sdkUpdate,deleteEntity as sdkDelete,getEntity as sdkGet, APP_ID} from "@/api/joorchin";
export function configured() {if(!APP_ID)throw new Error("Import this template into a Joorchin app and sign in before loading private workspace data.");}
export const normalize=row=>({...row,id:row._id ?? row.id,createdAt:row.created_at ?? row.createdAt});
export async function listEntities(model,filter={}) {configured();const rows=await sdkList(model,{filter,limit:1000});return Array.from(rows,normalize);}
export async function getEntity(model,id) {configured();return normalize(await sdkGet(model,String(id)));}
export async function createEntity(model,data) {configured();return normalize(await sdkCreate(model,Object.fromEntries(Object.entries(data).filter(([,v])=>v!==undefined && v!==null))));}
export async function updateEntity(model,id,data) {configured();return sdkUpdate(model,String(id),data);}
export async function deleteEntity(model,id) {configured();return sdkDelete(model,String(id));}
export const refresh=()=>window.dispatchEvent(new Event("site:refresh"));
