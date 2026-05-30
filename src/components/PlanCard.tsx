export const PlanCard = () => {
  return (
    <div className="rounded-md border border-(--color-border-plan) bg-(--color-surface) p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-end gap-1">
            <span className="text-2xl font-extrabold text-(--color-text-primary)">{"\u20B9"}4,999</span>
            <span className="pb-1 text-xs font-medium text-(--color-text-secondary)">/month</span>
          </div>
          <p className="mt-3 text-xs font-normal text-(--color-text-secondary)">Includes 5,000 credits/mo.</p>
        </div>

        <div className="pt-1 text-right">
          <p className="text-xs font-bold uppercase tracking-wider text-(--color-primary)">
            Selected Plan
          </p>
          <p className="text-lg font-bold text-(--color-text-primary)">Startup</p>
        </div>
      </div>
    </div>
  );
};
