/**
 * Lead forms (qualify form, free checklist, footer email).
 * UI + validation are live; submission is NOT wired yet.
 */

export type LeadFormName = "qualify" | "checklist" | "footer-checklist";

/**
 * TODO: send the lead to its destination (Klaviyo list or other — TBD).
 * Every form on the page funnels through here; this is the only place to change.
 */
export async function submitLead(
  form: LeadFormName,
  data: Record<string, string>,
): Promise<{ ok: boolean }> {
  if (import.meta.env.DEV)
    console.info("[submitLead] not wired yet", form, data);
  return { ok: true };
}

const messages: Record<string, (el: HTMLInputElement) => string> = {
  valueMissing: (el) => `${el.dataset.name ?? "This field"} is required.`,
  typeMismatch: () => "Enter a valid email address.",
  patternMismatch: (el) => el.dataset.patternMessage ?? "Check the format.",
};

function errorFor(el: HTMLInputElement): string {
  const v = el.validity;
  if (v.valid) return "";
  for (const key of Object.keys(messages)) {
    if (v[key as keyof ValidityState]) return messages[key](el);
  }
  return "Check this field.";
}

function setError(el: HTMLInputElement, msg: string) {
  const out = el.id ? document.getElementById(`${el.id}-error`) : null;
  el.setAttribute("aria-invalid", msg ? "true" : "false");
  if (out) out.textContent = msg;
}

/** Enhance every <form data-lead-form="name"> on the page. */
export function initLeadForms() {
  document
    .querySelectorAll<HTMLFormElement>("form[data-lead-form]")
    .forEach((form) => {
      form.noValidate = true;
      const fields = Array.from(
        form.querySelectorAll<HTMLInputElement>("input"),
      );
      const status = form.querySelector<HTMLElement>("[data-form-status]");

      fields.forEach((el) => {
        el.addEventListener(
          "blur",
          () => el.value && setError(el, errorFor(el)),
        );
        el.addEventListener(
          "input",
          () =>
            el.getAttribute("aria-invalid") === "true" &&
            setError(el, errorFor(el)),
        );
      });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        let firstInvalid: HTMLInputElement | null = null;
        for (const el of fields) {
          const msg = errorFor(el);
          setError(el, msg);
          if (msg && !firstInvalid) firstInvalid = el;
        }
        if (firstInvalid) {
          firstInvalid.focus();
          return;
        }
        const data = Object.fromEntries(new FormData(form).entries()) as Record<
          string,
          string
        >;
        const submit = form.querySelector<HTMLButtonElement>("[type=submit]");
        if (submit) submit.disabled = true;
        const res = await submitLead(
          form.dataset.leadForm as LeadFormName,
          data,
        );
        if (submit) submit.disabled = false;
        if (status) {
          status.textContent = res.ok
            ? (form.dataset.success ?? "Thanks, we’ll be in touch.")
            : "Something went wrong. Please try again.";
        }
        if (res.ok) form.reset();
      });
    });
}
