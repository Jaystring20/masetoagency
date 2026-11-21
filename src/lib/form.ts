/**
 * Marks required fields that are empty with aria-invalid, focuses the first one,
 * and returns true when every required field has a value.
 */
export function checkRequired(form: HTMLFormElement, names: string[]): boolean {
  let first: HTMLElement | null = null;
  for (const name of names) {
    const el = form.elements.namedItem(name);
    if (!(
      el instanceof HTMLInputElement ||
      el instanceof HTMLSelectElement ||
      el instanceof HTMLTextAreaElement
    ))
      continue;
    const empty = !el.value.trim();
    if (empty) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
    if (empty && !first) first = el;
  }
  first?.focus();
  return first === null;
}
