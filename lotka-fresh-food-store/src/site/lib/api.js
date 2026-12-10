import { APP_ID } from "@/api/joorchin";
import * as auth from "@/api/plugins/auth";
import {saveInquiry,requireIdentity,commerceMessage} from "@/site/services";
import {joorchinStatus} from "./joorchin";
export const delay = value => Promise.resolve(value);
export async function joorchinStatusGet() { return joorchinStatus(); }
export async function authRequestOtp({phone}) { requireIdentity(); await auth.requestOtp(phone); return {ok:true}; }
export async function authVerifyOtp({phone,otp}) { requireIdentity(); const data=await auth.verifyOtp(phone,otp); return {ok:true,user:data.user ?? data}; }
export async function authMe() { if(!APP_ID) return {user:null}; const user=await auth.me(); return {user}; }
export async function authLogout() { await auth.logout(); return {ok:true}; }
export async function ordersList() { return {orders:[]}; }
export async function ordersCreate() { return {ok:false,error:commerceMessage}; }
export async function ordersConfirm() { return {ok:false,error:commerceMessage}; }
export async function orderGet() { return null; }
export async function contactPost(input) { await saveInquiry({...input,message:input.body});return {ok:true}; }

