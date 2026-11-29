import { createFileRoute } from "@tanstack/react-router";
import { ZunoAdmin } from "../components/zuno-admin";

export const Route = createFileRoute("/")({
  component: ZunoAdminPage,
});

function ZunoAdminPage() {
  return <ZunoAdmin />;
}
