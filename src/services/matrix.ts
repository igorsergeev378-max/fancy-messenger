/**
 * Matrix integration entry point.
 * This module intentionally contains no credentials or hard-coded user data.
 * The next development phase will add login, persistent sessions, sync and E2EE.
 */
import * as sdk from 'matrix-js-sdk';

export function createMatrixClient(homeserverUrl: string) {
  const baseUrl = homeserverUrl.trim().replace(/\/$/, '');
  if (!/^https:\/\//i.test(baseUrl) && !/^http:\/\/localhost(?::\d+)?$/i.test(baseUrl)) {
    throw new Error('Для Matrix нужен HTTPS-адрес сервера (локально допускается localhost).');
  }
  return sdk.createClient({ baseUrl });
}

export async function initializeMatrixEncryption(client: ReturnType<typeof createMatrixClient>) {
  // Call after authenticating the user and before starting the sync loop.
  await client.initRustCrypto();
}
