import { getPluginAction } from '@/api/joorchin';

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getPublicSetup() {
  return getPluginAction('trust-seals', 'setup/public');
}
