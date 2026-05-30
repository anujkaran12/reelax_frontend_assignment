import type React from "react";
import { ChevronDown } from "lucide-react";
interface ICustomFieldProp {
  label: string;
  placeholder: string;
  className?: string;
  optional?: boolean;
  type?: "text" | "select";
}
export const CustomFields: React.FC<ICustomFieldProp> = ({
  label,
  placeholder,
  className = "",
  optional = false,
  type = "text",
}) => {
  return (
    <div className={`flex flex-col items-start justify-center gap-1 ${className}`}>
      <label className="text-xs text-[var(--color-text-label)] font-medium">
        {label} {optional && <span className="text-[var(--color-text-disabled)]">(Optional)</span>}
      </label>
      <div className="relative w-full">
        <input
          className="h-9 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 text-xs text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-placeholder-muted)] focus:border-[var(--color-primary)]"
          placeholder={placeholder}
          readOnly={type === "select"}
        />
        {type === "select" && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]">
            <ChevronDown className="size-4" />
          </span>
        )}
      </div>
    </div>
  );
};
