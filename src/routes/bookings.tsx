import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept working: sends visitors (and their ?from= tag) to /artists.
export const Route = createFileRoute("/bookings")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/artists", search: location.search as never, statusCode: 301 });
  },
});
