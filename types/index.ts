export interface BrokerAccount {
  id: string;
  name: string;
  balance: number;
  currency: string;
  status: "active" | "inactive" | "pending";
}

export interface MarketQuote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: string;
}

export interface TradeOrder {
  id: string;
  symbol: string;
  side: "buy" | "sell";
  quantity: number;
  price: number;
  status: "open" | "filled" | "cancelled";
  createdAt: string;
}

export type AccentColor = "cyan" | "purple" | "blue" | "green" | "red" | "amber";
