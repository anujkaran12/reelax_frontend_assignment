import { Wallet } from "lucide-react";

export const WalletBalance = () => {
  return (
    <div className="flex items-center justify-between gap-3 rounded border border-(--color-border) px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--color-surface-blue) text-(--color-primary)">
          <Wallet className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-(--color-text-primary)">Wallet Balance</p>
          <p className="text-xs text-(--color-text-secondary)">{"\u20B9"}500.00 available</p>
        </div>
      </div>

      <button className="shrink-0 rounded border border-(--color-border-action) px-3 py-1.5 text-sm font-semibold text-(--color-primary) transition hover:bg-(--color-surface-muted)">
        Apply
      </button>
    </div>
  );
};
