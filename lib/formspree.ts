export type UserRole = "tenant" | "landlord";

export type FormSource = "hero" | "validation";

export interface SignupPayload {
  email: string;
  role: UserRole;
  role_label: string;
  source: FormSource;
  feedback?: string;
}

export interface FormspreeResponse {
  ok: boolean;
  error?: string;
}

const ROLE_LABELS: Record<UserRole, string> = {
  tenant: "Ieškau būsto",
  landlord: "Nuomoju būstą",
};

export function getRoleLabel(role: UserRole): string {
  return ROLE_LABELS[role];
}

export async function submitSignup(
  payload: SignupPayload
): Promise<FormspreeResponse> {
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  if (!endpoint || endpoint.includes("PLACEHOLDER")) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { ok: true };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: payload.email,
      _replyto: payload.email,
      _subject: `Namay laukiančiųjų sąrašas (${payload.role_label})`,
      role: payload.role,
      role_label: payload.role_label,
      source: payload.source,
      ...(payload.feedback ? { feedback: payload.feedback } : {}),
    }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: string;
      errors?: { message?: string }[];
    } | null;

    const fieldError = data?.errors?.[0]?.message;
    return {
      ok: false,
      error:
        fieldError ?? data?.error ?? "Nepavyko išsiųsti. Bandykite dar kartą.",
    };
  }

  return { ok: true };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
