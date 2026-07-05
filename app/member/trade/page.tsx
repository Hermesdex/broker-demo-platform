import { TradeTerminal } from "@/components/trading/trade-terminal";

export default function TradePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Trade</h1>
        <p className="text-sm text-neutral-400">Eksekusi order demo.</p>
      </div>
      <TradeTerminal />
    </div>
  );
}
