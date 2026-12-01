export type CartEntry = { productId: string; quantity: number };
export type DeliverySelection = { area: string; date: string; slot: string };
export type OrderConfirmation = { reference: string; total: number; deliveryDate: string; deliverySlot: string; status: string };
