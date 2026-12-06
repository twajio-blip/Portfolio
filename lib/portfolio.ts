import { getLocalPool } from "./db";
import { createPublicSupabase } from "./supabase/public";
import {
  defaultPortfolioData,
  type ExperienceItem,
  type PortfolioData,
  type ProjectItem,
  type ServiceItem,
  type SiteProfile,
  type SkillGroup,
} from "./portfolio-data";

export * from "./portfolio-data";

export async function getPortfolioData(): Promise<PortfolioData> {
  const pool = getLocalPool();

  if (pool) {
    try {
      const [profileRes, skillsRes, expRes, projRes, srvRes] = await Promise.all([
        pool.query("select * from public.site_profile where id = 1 limit 1"),
        pool.query("select * from public.skill_groups order by sort_order asc"),
        pool.query("select * from public.experiences order by sort_order asc"),
        pool.query("select * from public.projects order by sort_order asc"),
        pool.query("select * from public.services order by sort_order asc"),
      ]);

      return {
        profile:
          (profileRes.rows[0] as SiteProfile | undefined) ??
          defaultPortfolioData.profile,
        skills:
          skillsRes.rows.length > 0
            ? (skillsRes.rows as SkillGroup[])
            : defaultPortfolioData.skills,
        experiences:
          expRes.rows.length > 0
            ? (expRes.rows as ExperienceItem[])
            : defaultPortfolioData.experiences,
        projects:
          projRes.rows.length > 0
            ? (projRes.rows as ProjectItem[])
            : defaultPortfolioData.projects,
        services:
          srvRes.rows.length > 0
            ? (srvRes.rows as ServiceItem[])
            : defaultPortfolioData.services,
      };
    } catch {
      return defaultPortfolioData;
    }
  }

  const supabase = createPublicSupabase();
  if (!supabase) return defaultPortfolioData;

  try {
    const [profileRes, skillsRes, expRes, projRes, srvRes] = await Promise.all([
      supabase.from("site_profile").select("*").eq("id", 1).maybeSingle(),
      supabase
        .from("skill_groups")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("experiences")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("services")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

    return {
      profile: (profileRes.data as SiteProfile | null) ?? defaultPortfolioData.profile,
      skills:
        skillsRes.data && skillsRes.data.length > 0
          ? (skillsRes.data as SkillGroup[])
          : defaultPortfolioData.skills,
      experiences:
        expRes.data && expRes.data.length > 0
          ? (expRes.data as ExperienceItem[])
          : defaultPortfolioData.experiences,
      projects:
        projRes.data && projRes.data.length > 0
          ? (projRes.data as ProjectItem[])
          : defaultPortfolioData.projects,
      services:
        srvRes.data && srvRes.data.length > 0
          ? (srvRes.data as ServiceItem[])
          : defaultPortfolioData.services,
    };
  } catch {
    return defaultPortfolioData;
  }
}
