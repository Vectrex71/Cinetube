const DEFAULT_MONITOR_URL = 'https://ais-pre-f2nkxh4jwzzwsvw3iinwko-159566478505.europe-west3.run.app';
const SERVICE_ID = 'cinetube';
const SESSION_KEY = 'synlabs_telemetry_wake_sent';

let hasTriggeredThisLoad = false;

/**
 * Sends a passive, non-blocking wake beacon to the Syn-Labs TV Dashboard
 * once per browser session.
 */
export function sendWakeBeacon(): void {
  if (typeof window === 'undefined' || hasTriggeredThisLoad) return;

  try {
    if (window.sessionStorage?.getItem(SESSION_KEY) === '1') {
      hasTriggeredThisLoad = true;
      return;
    }
    window.sessionStorage?.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage access errors (e.g. restricted contexts)
  }

  hasTriggeredThisLoad = true;

  const configuredUrl = import.meta.env.VITE_MONITOR_URL || DEFAULT_MONITOR_URL;
  const baseUrl = configuredUrl.trim().replace(/\/+$/, '');
  if (!baseUrl) return;

  const endpoint = `${baseUrl}/api/hit`;
  const payload = JSON.stringify({ id: SERVICE_ID, event: 'wake' });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const queued = navigator.sendBeacon(endpoint, payload);
      if (queued) return;
    }

    if (typeof fetch === 'function') {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Passive telemetry must never affect app behavior
  }
}
