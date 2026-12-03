import {listAvailability,bookSlot as reserve} from "@/api/plugins/bookings";
import {saveInquiry,saveSubscriber,requireIdentity} from "@/site/services";
const status=()=>import.meta.env.VITE_APP_ID ? "live" : "demo";
export const getStatus=status;
export function onStatus(fn) { fn(status());return ()=>{}; }
export const backendConfig={appId:import.meta.env.VITE_APP_ID ?? null,serverUrl:"/api/v1"};
export async function listRecords(entity,fallback) { return {rows:fallback,live:false}; } // Source marketing copy, not API records.
export async function submitLead(input) { try {const row=await saveInquiry(input);return {ok:true,reference:row._id ?? row.id,live:true,message:"Your inquiry was saved."};} catch(error) {return {ok:false,message:error.message};} }
export async function subscribe(email,source) { try {await saveSubscriber(email,source);return {ok:true,live:true,message:"Subscription saved."};} catch(error) {return {ok:false,message:error.message};} }
export async function getAvailability() { if(!import.meta.env.VITE_APP_ID) return {rows:[],live:false}; const rows=await listAvailability(); return {rows:Array.from(rows).map(row=>{const date=new Date(row.startsAt ?? row.start);return {id:row._id ?? row.id,startsAt:date.toISOString(),label:date.toLocaleString(),dayLabel:date.toLocaleDateString(),timeLabel:date.toLocaleTimeString(),durationMinutes:row.durationMinutes ?? 30,available:row.available !== false,live:true};}),live:true}; }
export async function bookSlot(slot,input) { try {requireIdentity();const row=await reserve({slotId:slot.id,customerName:input.name,customerEmail:input.email,customerPhone:input.phone ?? "",notes:input.goal});return {ok:true,reference:row._id ?? row.id,live:true,message:"Your booking was saved."};} catch(error) {return {ok:false,message:error.message};} }

