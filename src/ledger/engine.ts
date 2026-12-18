import path from "node:path";
import type { Hold, LedgerEvent, ShopState } from "./types";

/** Local-file shop ledger. Methods are stubs for Milestone 1. */
export class LedgerEngine {
  readonly dataDir: string;

  constructor(dataDir = path.join(process.cwd(), "data")) {
    this.dataDir = dataDir;
  }

  async recover(): Promise<ShopState> {
    throw new Error("TODO: recover");
  }

  async append(_event: LedgerEvent): Promise<void> {
    throw new Error("TODO: append");
  }

  async holdStock(_orderId: string, _sku: string, _qty: number): Promise<Hold> {
    throw new Error("TODO: holdStock");
  }

  async rushReassign(
    _fromOrderId: string,
    _toOrderId: string,
    _sku: string,
    _qty: number,
  ): Promise<Hold> {
    throw new Error("TODO: rushReassign");
  }
}
