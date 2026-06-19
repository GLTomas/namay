"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { RoleSelector } from "@/components/RoleSelector";
import {
  submitSignup,
  validateEmail,
  getRoleLabel,
  type UserRole,
  type FormSource,
} from "@/lib/formspree";
import { trackSignupSubmit } from "@/lib/analytics";
import { CheckCircle2 } from "lucide-react";

interface EmailSignupFormProps {
  variant: FormSource;
  showFeedback?: boolean;
  submitLabel: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

export function EmailSignupForm({
  variant,
  showFeedback = false,
  submitLabel,
}: EmailSignupFormProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole | null>(null);
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    role?: string;
  }>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setErrorMessage("");

    const errors: { email?: string; role?: string } = {};

    if (!email.trim()) {
      errors.email = "Įveskite el. paštą";
    } else if (!validateEmail(email)) {
      errors.email = "Įveskite teisingą el. pašto adresą";
    }

    if (!role) {
      errors.role = "Pasirinkite savo vaidmenį";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setStatus("submitting");

    const result = await submitSignup({
      email: email.trim(),
      role: role!,
      role_label: getRoleLabel(role!),
      source: variant,
      ...(showFeedback && feedback.trim() ? { feedback: feedback.trim() } : {}),
    });

    if (result.ok) {
      trackSignupSubmit(role!, variant);
      setStatus("success");
      return;
    }

    setStatus("error");
    setErrorMessage(result.error ?? "Nepavyko išsiųsti. Bandykite dar kartą.");
  }

  if (status === "success") {
    return (
      <div className="animate-fade-in rounded-2xl border border-success/25 bg-success-light p-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-success" />
        <p className="text-base font-semibold text-foreground">
          Ačiū! Esate laukiančiųjų sąraše.
        </p>
        <p className="mt-1 text-sm text-muted">
          Pranešime, kai Namay bus pasiruošęs paleidimui.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <Input
          type="email"
          name="email"
          placeholder="Jūsų el. paštas"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!fieldErrors.email}
          aria-invalid={!!fieldErrors.email}
          aria-describedby={fieldErrors.email ? "email-error" : undefined}
          autoComplete="email"
        />
        {fieldErrors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-red-500">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <RoleSelector
          value={role}
          onChange={setRole}
          source={variant}
          error={!!fieldErrors.role}
        />
        {fieldErrors.role && (
          <p className="mt-1.5 text-xs text-red-500">{fieldErrors.role}</p>
        )}
      </div>

      {showFeedback && (
        <div>
          <Textarea
            name="feedback"
            placeholder="Kas šiuo metu jums sunkiausia nuomos procese?"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={3}
            maxLength={1000}
          />
        </div>
      )}

      {status === "error" && errorMessage && (
        <p className="text-sm text-red-500" role="alert">
          {errorMessage}
        </p>
      )}

      <Button type="submit" loading={status === "submitting"} fullWidth>
        {submitLabel}
      </Button>
    </form>
  );
}
