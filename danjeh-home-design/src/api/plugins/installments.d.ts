/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').InstallmentsInstallmentPlanRow>>}
 */
export function listInstallment_plans(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").InstallmentsInstallmentPlanRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').InstallmentsInstallmentPlanRow>}
 */
export function getInstallment_plan(id: string): Promise<import("../plugin-models.js").InstallmentsInstallmentPlanRow>;
/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').InstallmentsInstallmentPlanRow>}
 */
export function createInstallment_plan(data: Record<string, unknown>): Promise<import("../plugin-models.js").InstallmentsInstallmentPlanRow>;
/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').InstallmentsInstallmentPlanRow>}
 */
export function updateInstallment_plan(id: string, data: Record<string, unknown>): Promise<import("../plugin-models.js").InstallmentsInstallmentPlanRow>;
/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export function deleteInstallment_plan(id: string): Promise<Record<string, unknown>>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listInstallmentOptions(): Promise<import("../joorchin.js").ApiResult>;
export { listGateways };
import { listGateways } from '@/api/plugins/payments';
export { checkout, startCheckout, confirmOrder } from "@/api/plugins/ecommerce";
