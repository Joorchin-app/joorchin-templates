import { joorchinFetch as fetch } from '../joorchin.js';
import { APP_ID, joorchinResponseError } from '@/api/joorchin';
import { getAuthHeaders } from '../auth.js';
import { useQuery } from '@tanstack/react-query';

const BASE = `/api/v1/apps/${APP_ID}/ai/assistant`;
/** @typedef {{role:'user'|'assistant',content:string}} AiMessage */
/** @typedef {{id:string,displayName:string,kind?:'image',priced:boolean,pricePerImage?:{unit:string,amount:number},pricePerMillion?:{unit:string,input?:number,output?:number}}} AiModel */
/** @typedef {{url:string,permalink:string,mimeType:string}} AiImage */

async function call(path, body, extraHeaders = {}) {
  const response = await fetch(BASE + path, {
    method: body ? 'POST' : 'GET',
    headers: { ...getAuthHeaders(), ...extraHeaders, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response;
}

/** Enabled chat and image models with their prices in credits. @returns {Promise<{enabled:boolean,billingMode:string,items:AiModel[]}>} */
export async function listAiModels() { return (await call('/models')).json(); }

/** React Query wrapper for listAiModels. @param {{enabled?:boolean}} [options] */
export function useAiModels(options = {}) {
  return useQuery({ queryKey: ['ai-assistant', 'models'], queryFn: listAiModels, enabled: options.enabled !== false });
}

/**
 * One chat answer. The owner's system prompt is applied server-side; send only user/assistant turns.
 * @param {{model:string,messages:AiMessage[],maxTokens?:number,temperature?:number}} input
 * @returns {Promise<{text:string,usage?:object,callId?:string}>}
 */
export async function sendMessage({ model, messages, maxTokens, temperature }) {
  const data = await (await call('/chat', { model, messages, ...(maxTokens ? { max_tokens: maxTokens } : {}), ...(temperature !== undefined ? { temperature } : {}) })).json();
  return { text: data.choices?.[0]?.message?.content ?? '', usage: data.usage, callId: data.joorchin?.callId };
}

/**
 * Streamed chat answer; yields text deltas as they arrive.
 * @param {{model:string,messages:AiMessage[],maxTokens?:number,temperature?:number}} input
 * @returns {AsyncGenerator<string>}
 */
export async function* streamMessage({ model, messages, maxTokens, temperature }) {
  const response = await call('/chat', { model, messages, stream: true, ...(maxTokens ? { max_tokens: maxTokens } : {}), ...(temperature !== undefined ? { temperature } : {}) });
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let tail = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    const lines = (tail + decoder.decode(value, { stream: true })).split('\n');
    tail = lines.pop() ?? '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const delta = JSON.parse(payload).choices?.[0]?.delta?.content;
        if (delta) yield delta;
      } catch { /* keepalive or partial line */ }
    }
  }
}

/**
 * Generate images. They are stored as platform assets: render `images[i].url` directly in an <img>.
 * @param {{model:string,prompt:string,n?:number,size?:'1024x1024'|'1024x1536'|'1536x1024'|'auto',quality?:'low'|'medium'|'high'|'auto'}} input
 * @returns {Promise<{images:AiImage[],callId?:string}>}
 */
export async function generateImage({ model, prompt, n, size, quality }) {
  const data = await (await call('/images', { model, prompt, ...(n ? { n } : {}), ...(size ? { size } : {}), ...(quality ? { quality } : {}) })).json();
  return { images: data.data ?? [], callId: data.joorchin?.callId };
}
