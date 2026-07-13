import { cookies } from "next/headers";
import { client } from "@/lib/sanity";
import { getLandingProjects } from "@/lib/queries";
import HomeCanvas from "@/components/HomeCanvas";
import HomeGate from "@/components/HomeGate";
import type { LandingProject } from "@/types";

export default async function Home() {
  const cookieStore = await cookies();
  const hasAccess = cookieStore.get("portfolio_access")?.value === "granted";

  if (!hasAccess) {
    return <HomeGate />;
  }

  let projects: LandingProject[] = [];
  try {
    projects = await client.fetch<LandingProject[]>(getLandingProjects);
  } catch (err) {
    console.error("[home] failed to fetch projects:", err);
  }
  return <HomeCanvas projects={projects} />;
}