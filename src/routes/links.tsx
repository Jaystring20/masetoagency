import { createFileRoute, redirect } from "@tanstack/react-router";

// Old link-in-bio address kept working: sends visitors to the @masetoagency link page.
export const Route = createFileRoute("/links")({
  beforeLoad: () => {
    throw redirect({ to: "/masetoagency", statusCode: 301 });
  },
});
