import {saveInquiry,saveSubscriber,commerceMessage} from "@/site/services";
export async function submitLead(input) { await saveInquiry(input); return {ok:true}; }
export async function subscribe(email) { await saveSubscriber(email); return {ok:true}; }
export async function submitOrder() { throw new Error(commerceMessage); }

