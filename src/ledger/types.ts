export type ServiceOrderState =
  | "open"
  | "diagnosis"
  | "approved"
  | "repair"
  | "delivered"
  | "cancelled";

export const SERVICE_ORDER_TRANSITIONS: Record<
  ServiceOrderState,
  readonly ServiceOrderState[]
> = {
  open: ["diagnosis", "cancelled"],
  diagnosis: ["approved", "cancelled"],
  approved: ["repair", "cancelled"],
  repair: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

export type HoldStatus = "active" | "consumed" | "released" | "expired" | "reassigned";

export interface StockItem {
  sku: string;
  name: string;
  available: number;
  held: number;
}

export interface Hold {
  id: string;
  orderId: string;
  sku: string;
  qty: number;
  status: HoldStatus;
  expiresAt: number;
}

export interface ServiceOrder {
  id: string;
  customerName: string;
  deviceLabel: string;
  state: ServiceOrderState;
  rush: boolean;
}

export type LedgerEvent = {
  type: string;
  seq: number;
  at: number;
  id: string;
  [key: string]: unknown;
};

export interface ShopState {
  clock: number;
  stock: Record<string, StockItem>;
  holds: Record<string, Hold>;
  orders: Record<string, ServiceOrder>;
  lastSeq: number;
}
