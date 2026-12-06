import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function sqlLiteral(value) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "array[]::text[]";
    return `array[${value.map((item) => sqlLiteral(String(item))).join(", ")}]`;
  }
  if (typeof value === "object") {
    return `${sqlLiteral(JSON.stringify(value))}::jsonb`;
  }
  return `'${String(value).replace(/'/g, "''")}'`;
}

loadEnvLocal();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Missing DATABASE_URL in .env.local");
  process.exit(1);
}

const client = new pg.Client({ connectionString: databaseUrl });

try {
  await client.connect();

  const [profileRes, skillsRes, expRes, projRes, srvRes] = await Promise.all([
    client.query("select * from public.site_profile where id = 1"),
    client.query("select * from public.skill_groups order by sort_order asc"),
    client.query("select * from public.experiences order by sort_order asc"),
    client.query("select * from public.projects order by sort_order asc"),
    client.query("select * from public.services order by sort_order asc"),
  ]);

  const lines = [
    "-- Exported from local PostgreSQL for Supabase import",
    `-- Generated at ${new Date().toISOString()}`,
    "",
  ];

  if (profileRes.rows[0]) {
    const p = profileRes.rows[0];
    lines.push(
      `insert into public.site_profile (id, name, role, availability_text, availability_subtext, hero_eyebrow, hero_headline_prefix, hero_headline_highlight, hero_headline_suffix, hero_bio, location, portrait_url, about_paragraphs, about_highlights, contact_email, github_url) values (1, ${sqlLiteral(p.name)}, ${sqlLiteral(p.role)}, ${sqlLiteral(p.availability_text)}, ${sqlLiteral(p.availability_subtext)}, ${sqlLiteral(p.hero_eyebrow)}, ${sqlLiteral(p.hero_headline_prefix)}, ${sqlLiteral(p.hero_headline_highlight)}, ${sqlLiteral(p.hero_headline_suffix)}, ${sqlLiteral(p.hero_bio)}, ${sqlLiteral(p.location)}, ${sqlLiteral(p.portrait_url)}, ${sqlLiteral(p.about_paragraphs)}, ${sqlLiteral(p.about_highlights)}, ${sqlLiteral(p.contact_email)}, ${sqlLiteral(p.github_url)}) on conflict (id) do update set name = excluded.name, role = excluded.role, availability_text = excluded.availability_text, availability_subtext = excluded.availability_subtext, hero_eyebrow = excluded.hero_eyebrow, hero_headline_prefix = excluded.hero_headline_prefix, hero_headline_highlight = excluded.hero_headline_highlight, hero_headline_suffix = excluded.hero_headline_suffix, hero_bio = excluded.hero_bio, location = excluded.location, portrait_url = excluded.portrait_url, about_paragraphs = excluded.about_paragraphs, about_highlights = excluded.about_highlights, contact_email = excluded.contact_email, github_url = excluded.github_url, updated_at = now();`,
      ""
    );
  }

  lines.push("truncate table public.skill_groups;");
  for (const s of skillsRes.rows) {
    lines.push(
      `insert into public.skill_groups (id, title, icon_name, items, sort_order) values (${sqlLiteral(s.id)}, ${sqlLiteral(s.title)}, ${sqlLiteral(s.icon_name)}, ${sqlLiteral(s.items)}, ${sqlLiteral(s.sort_order)});`
    );
  }
  lines.push("");

  lines.push("truncate table public.experiences;");
  for (const e of expRes.rows) {
    lines.push(
      `insert into public.experiences (id, role, company, period, description, is_current, sort_order) values (${sqlLiteral(e.id)}, ${sqlLiteral(e.role)}, ${sqlLiteral(e.company)}, ${sqlLiteral(e.period)}, ${sqlLiteral(e.description)}, ${sqlLiteral(e.is_current)}, ${sqlLiteral(e.sort_order)});`
    );
  }
  lines.push("");

  lines.push("truncate table public.projects;");
  for (const pr of projRes.rows) {
    lines.push(
      `insert into public.projects (id, number, name, category, description, stack, link, image, sort_order) values (${sqlLiteral(pr.id)}, ${sqlLiteral(pr.number)}, ${sqlLiteral(pr.name)}, ${sqlLiteral(pr.category)}, ${sqlLiteral(pr.description)}, ${sqlLiteral(pr.stack)}, ${sqlLiteral(pr.link)}, ${sqlLiteral(pr.image)}, ${sqlLiteral(pr.sort_order)});`
    );
  }
  lines.push("");

  lines.push("truncate table public.services;");
  for (const sv of srvRes.rows) {
    lines.push(
      `insert into public.services (id, number, tag, title, description, stack, icon_name, visual_type, sort_order) values (${sqlLiteral(sv.id)}, ${sqlLiteral(sv.number)}, ${sqlLiteral(sv.tag)}, ${sqlLiteral(sv.title)}, ${sqlLiteral(sv.description)}, ${sqlLiteral(sv.stack)}, ${sqlLiteral(sv.icon_name)}, ${sqlLiteral(sv.visual_type)}, ${sqlLiteral(sv.sort_order)});`
    );
  }
  lines.push("");

  const outPath = path.resolve(process.cwd(), "supabase/export-to-supabase.sql");
  fs.writeFileSync(outPath, lines.join("\n"), "utf8");
  console.log(`Exported local PostgreSQL data to ${outPath}`);
} catch (err) {
  console.error("Database export failed:", err.message);
  process.exit(1);
} finally {
  await client.end();
}
