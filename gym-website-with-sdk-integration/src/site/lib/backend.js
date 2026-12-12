import { APP_ID } from "@/api/joorchin";
import {saveInquiry} from "@/site/services";
export const backendConfig={appId:APP_ID ?? null};
export async function pingBackend() { return APP_ID ? "checking" : "offline"; }
export async function fetchPlans() { return null; } // Static membership board is marketing, not paid entitlement.
export function queuedLeadCount() { return 0; }
export async function flushLeadQueue() { return 0; }
export async function submitLead(input) { try {await saveInquiry(input);return {state:"sent"};} catch(error) {return {state:"error",message:error.message};} }

