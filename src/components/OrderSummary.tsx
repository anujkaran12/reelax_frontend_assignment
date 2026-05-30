import { CircleArrowUp } from "lucide-react";
import { CouponSelector } from "./CouponSelector";
import { PlanCard } from "./PlanCard";
import { WalletBalance } from "./WalletBalance";

const priceRows = [
  { label: "Subtotal", value: "\u20B914,999.00" },
  { label: "Tax (18% GST)", value: "\u20B91,079.64" },
];

export const OrderSummary = () => {
  return (
    <aside className="space-y-4">
      <section className="rounded-lg bg-(--color-surface) px-6 py-7 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-(--color-text-primary)">Order Summary</h2>
        <PlanCard />
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-(--color-primary-border) bg-(--color-primary-soft) p-2.5 text-sm font-bold text-(--color-primary) transition hover:bg-(--color-surface-blue)">
          <CircleArrowUp className="size-4" />
          Upgrade to Growth Plan
        </button>
      </section>

      <section className="rounded-lg bg-(--color-surface) p-6 shadow-sm">
        <div className="space-y-3">
          <WalletBalance />
          <CouponSelector />
        </div>

        <div className="mt-5 space-y-4">
          {priceRows.map((row) => (
            <div className="flex items-center justify-between gap-4 text-xs" key={row.label}>
              <span className="font-medium text-(--color-text-secondary)">{row.label}</span>
              <span className="font-bold text-(--color-text-primary)">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-(--color-border) pt-5">
          <span className="text-base font-bold text-(--color-text-primary)">Total due today</span>
          <span className="text-xl font-bold text-(--color-primary)">16,078.64</span>
        </div>

        <button className="mt-6 p-2.5 w-full rounded bg-(--color-primary) text-sm font-semibold text-(--color-surface) transition hover:bg-(--color-primary-hover)">
          Proceed to Payment
        </button>
      </section>
    </aside>
  );
};
