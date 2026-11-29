import { redirect } from "next/navigation";

// /dashboard has no content of its own yet: go straight to the projects list.
export default function DashboardHome() {
  redirect("/dashboard/projects");
}
