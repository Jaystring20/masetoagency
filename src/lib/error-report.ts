// Client-side error reporting for React error boundaries. Logs to the browser
// console with the route; add a hosted error tracker here later if needed.
export function reportAppError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  console.error("[app-error]", { route: window.location.pathname, ...context }, error);
}
