"use client";

import { type UserRole, type FormSource } from "@/lib/formspree";
import { trackRoleSelect } from "@/lib/analytics";

interface RoleSelectorProps {
  value: UserRole | null;
  onChange: (role: UserRole) => void;
  source: FormSource;
  error?: boolean;
}

const ROLES: { value: UserRole; label: string }[] = [
  { value: "tenant", label: "Ieškau būsto" },
  { value: "landlord", label: "Nuomoju būstą" },
];

export function RoleSelector({
  value,
  onChange,
  source,
  error = false,
}: RoleSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Pasirinkite savo vaidmenį"
      className={`flex flex-col gap-2 sm:flex-row ${error ? "rounded-xl ring-2 ring-red-400/50" : ""}`}
    >
      {ROLES.map((role) => {
        const selected = value === role.value;
        return (
          <button
            key={role.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => {
              onChange(role.value);
              trackRoleSelect(role.value, source);
            }}
            className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              selected
                ? "border-primary bg-primary-light text-foreground shadow-sm"
                : "border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {role.label}
          </button>
        );
      })}
    </div>
  );
}
