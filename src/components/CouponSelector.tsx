import { ChevronUp, Tag } from "lucide-react";

const coupons = [
  { code: "WELCOME20", description: "20% off on your first month", selected: true },
  { code: "ANNUAL50", description: "50% off on annual plans", selected: false },
];

export const CouponSelector = () => {
  return (
    <div className="overflow-hidden rounded border border-(--color-border)">
      <div className="flex items-center justify-between border-b border-(--color-border) px-4 py-4">
        <div className="flex items-center gap-3">
          <Tag className="size-4 text-(--color-text-secondary)" />
          <p className="text-sm font-bold text-(--color-text-primary)">Apply Coupon</p>
        </div>
        <ChevronUp className="size-4 text-(--color-text-secondary)" />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            className="p-2.5 min-w-0 flex-1 rounded border border-(--color-border) px-3 text-sm outline-none placeholder:text-(--color-coupon-muted) focus:border-(--color-primary)"
            placeholder="Enter coupon code"
          />
          <button className="h-10 rounded border border-(--color-border-soft-blue) px-4 text-sm font-semibold text-(--color-primary) transition hover:bg-(--color-surface-muted)">
            Apply
          </button>
        </div>

        {coupons.map((coupon) => (
          <button
            key={coupon.code}
            className={`flex p-2.5 w-full items-center justify-between rounded border px-3 text-left transition ${
              coupon.selected
                ? "border-(--color-primary) bg-(--color-surface)"
                : "border-(--color-border) bg-(--color-surface) hover:border-(--color-border-soft-blue)"
            }`}
          >
            <span className="min-w-0">
              <span className="text-sm font-bold text-(--color-text-primary)">{coupon.code}</span>
              <span className="mt-1 block text-xs text-(--color-coupon-muted) sm:ml-2 sm:mt-0 sm:inline">
                {coupon.description}
              </span>
            </span>
            <span
              className={`ml-3 h-4 w-4 shrink-0 rounded-full border-(--color-primary) ${
                coupon.selected ? "border-4 bg-(--color-surface) ring-2 ring-(--color-surface)" : "border-2"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
