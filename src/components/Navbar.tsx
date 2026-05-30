import { DiamondPlus, Menu, Plus, Search, User } from "lucide-react";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-10 w-full bg-(--color-nav-bg) px-4 py-2 shadow-sm">
      <nav className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-4">
        <div className="order-2 flex h-9 w-full min-w-0 items-center gap-2 rounded border border-(--color-primary-ring) bg-(--color-surface) px-2 shadow-sm sm:order-1 sm:max-w-sm">
          <input
            placeholder="Find influencers to collaborate with"
            className="min-w-0 flex-1 bg-transparent text-xs text-(--color-text-primary) outline-none placeholder:text-(--color-placeholder)"
          />
          <Search className="size-4 shrink-0 text-(--color-text-icon)" />
        </div>

        <div className="order-1 flex w-full shrink-0 items-center justify-between gap-2 sm:order-2 sm:w-auto">
          <div className="flex items-center justify-center gap-2">
            <button className="flex h-7 items-center justify-center gap-1 rounded bg-(--color-accent) px-2 text-xs font-medium text-(--color-surface) shadow-sm transition hover:bg-(--color-accent-hover)">
              <DiamondPlus className="size-3" />
              Upgrade
            </button>

            <button className="flex h-7 items-center justify-center gap-1 rounded bg-(--color-primary) px-2 text-xs font-medium text-(--color-surface) shadow-sm transition hover:bg-(--color-primary-hover)">
              <Plus className="size-3" />
              <span className="hidden sm:inline">Create Campaign</span>
              <span className="sm:hidden">Create</span>
            </button>
          </div>

          <button className="flex h-8 items-center justify-center gap-2 rounded-full bg-(--color-surface) px-2 text-(--color-text-primary) transition hover:bg-(--color-surface-muted)">
            <span className="flex size-5 items-center justify-center rounded-full bg-(--color-primary-icon-bg) text-(--color-primary-icon)">
              <User className="size-4 fill-current" />
            </span>
            <Menu className="size-4" />
          </button>
        </div>
      </nav>
    </header>
  );
};
