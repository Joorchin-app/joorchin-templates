/**
 * installments plugin client — import from '@/api/plugins/installments'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import {
  listPluginRecords,
  getPluginRecord,
  createPluginRecord,
  updatePluginRecord,
  deletePluginRecord,
} from '@/api/joorchin';

const PLUGIN_ID = 'installments';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').InstallmentsInstallmentPlanRow>>}
 */
export async function listInstallment_plans(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'installment_plan', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').InstallmentsInstallmentPlanRow>}
 */
export async function getInstallment_plan(id) {
  return getPluginRecord(PLUGIN_ID, 'installment_plan', id);
}

/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').InstallmentsInstallmentPlanRow>}
 */
export async function createInstallment_plan(data) {
  return createPluginRecord(PLUGIN_ID, 'installment_plan', data);
}

/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').InstallmentsInstallmentPlanRow>}
 */
export async function updateInstallment_plan(id, data) {
  return updatePluginRecord(PLUGIN_ID, 'installment_plan', id, data);
}

/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export async function deleteInstallment_plan(id) {
  return deletePluginRecord(PLUGIN_ID, 'installment_plan', id);
}

// A re-export (`export { x } from`) creates no local binding, so this module
// must import listGateways to call it (app 6ab433d1…, 2026-09-23).
import { listGateways } from '@/api/plugins/payments';

export { listGateways };
export { checkout, startCheckout, confirmOrder } from '@/api/plugins/ecommerce';

function rowsOf(result) {
  return Array.isArray(result) ? result : result?.data || [];
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listInstallmentOptions() {
  const [plans, gateways] = await Promise.all([listInstallment_plans({ filter: { active: true } }), listGateways()]);
  const available = rowsOf(gateways);
  return rowsOf(plans).filter((plan) => available.some((gateway) => gateway.id === plan.gateway && gateway.live !== false));
}
