import { sdkClientIdentity } from "../joorchin.js";
/**
 * Realtime plugin client — Bun native WebSocket at /ws-user-apps.
 */
import { getAuthHeaders } from '../auth.js';

const APP_ID = import.meta.env.VITE_APP_ID;

function wsUrl() {
  const appId = String(APP_ID || '').trim();
  if (!appId) throw new Error('[joorchin] VITE_APP_ID is not set');
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const token = getAuthHeaders().Authorization?.replace(/^Bearer\s+/i, '') || '';
  const params = new URLSearchParams({ app_id: appId });
  const identity = sdkClientIdentity();
  if (identity) params.set('client', identity);
  if (token) params.set('token', token);
  return `${proto}//${window.location.host}/ws-user-apps?${params}`;
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function connectRealtime(/** @type {{onMessage?: unknown, onOpen?: unknown, onClose?: unknown}} */ { onMessage, onOpen, onClose } = {}) {
  const ws = new WebSocket(wsUrl());
  ws.addEventListener('open', () => onOpen?.(ws));
  ws.addEventListener('message', (event) => {
    try {
      onMessage?.(JSON.parse(event.data));
    } catch {
      onMessage?.(event.data);
    }
  });
  ws.addEventListener('close', () => onClose?.());
  return {
    socket: ws,
    join(room) {
      ws.send(JSON.stringify({ type: 'join', room }));
    },
    leave(room) {
      ws.send(JSON.stringify({ type: 'leave', room }));
    },
    close() {
      ws.close();
    },
  };
}

export { APP_ID };
