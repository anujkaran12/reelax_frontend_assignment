import type React from "react";
import { ChevronDown } from "lucide-react";
interface ICustomFieldProp {
  label: string;
  placeholder: string;
  value?: string;
  className?: string;
  optional?: boolean;
  type?: "text" | "select";
}
export const CustomFields: React.FC<ICustomFieldProp> = ({
  label,
  placeholder,
  value,
  className = "",
  optional = false,
  type = "text",
}) => {
  return (
    <div className={`flex flex-col items-start justify-center gap-1 ${className}`}>
      <label className="text-xs text-(--color-text-label) font-medium">
        {label} {optional && <span className="text-(--color-text-disabled)">(Optional)</span>}
      </label>
      <div className="relative w-full">
        <input
          className="p-2.5 w-full rounded-md border border-(--color-border) bg-(--color-surface-muted) px-4 text-xs text-(--color-text-secondary) outline-none transition placeholder:text-(--color-text-secondary) focus:border-(--color-primary) disabled:cursor-not-allowed disabled:text-(--color-text-secondary)"
          placeholder={placeholder}
          value={value}
          readOnly={type === "select"}
          
        />
        {type === "select" && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-(--color-primary)">
            <ChevronDown className="size-4" />
          </span>
        )}
      </div>
    </div>
  );
};
