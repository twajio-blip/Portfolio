import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getLocalPool } from "@/lib/db";
import { getLocalAdminEmail } from "@/lib/local-auth";

async function requireLocalAdmin() {
  const email = await getLocalAdminEmail();
  if (!email) return null;
  return getLocalPool();
}

export async function POST(request: Request) {
  const pool = await requireLocalAdmin();
  if (!pool) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { entity, data } = await request.json();

    if (entity === "profile") {
      await pool.query(
        `insert into public.site_profile (
          id, name, role, availability_text, availability_subtext,
          hero_eyebrow, hero_headline_prefix, hero_headline_highlight, hero_headline_suffix,
          hero_bio, location, portrait_url, about_paragraphs, about_highlights,
          contact_email, github_url, updated_at
        ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::jsonb,$14::jsonb,$15,$16,now())
        on conflict (id) do update set
          name = excluded.name,
          role = excluded.role,
          availability_text = excluded.availability_text,
          availability_subtext = excluded.availability_subtext,
          hero_eyebrow = excluded.hero_eyebrow,
          hero_headline_prefix = excluded.hero_headline_prefix,
          hero_headline_highlight = excluded.hero_headline_highlight,
          hero_headline_suffix = excluded.hero_headline_suffix,
          hero_bio = excluded.hero_bio,
          location = excluded.location,
          portrait_url = excluded.portrait_url,
          about_paragraphs = excluded.about_paragraphs,
          about_highlights = excluded.about_highlights,
          contact_email = excluded.contact_email,
          github_url = excluded.github_url,
          updated_at = now()`,
        [
          1,
          data.name,
          data.role,
          data.availability_text,
          data.availability_subtext,
          data.hero_eyebrow,
          data.hero_headline_prefix,
          data.hero_headline_highlight,
          data.hero_headline_suffix,
          data.hero_bio,
          data.location,
          data.portrait_url,
          JSON.stringify(data.about_paragraphs ?? []),
          JSON.stringify(data.about_highlights ?? []),
          data.contact_email,
          data.github_url,
        ]
      );
      revalidatePath("/");
      return NextResponse.json({ success: true });
    }

    if (entity === "project") {
      const isNew = String(data.id).startsWith("new-");
      const res = isNew
        ? await pool.query(
            `insert into public.projects (number, name, category, description, stack, link, image, sort_order)
             values ($1,$2,$3,$4,$5,$6,$7,$8) returning *`,
            [
              data.number,
              data.name,
              data.category,
              data.description,
              data.stack ?? [],
              data.link || null,
              data.image,
              data.sort_order ?? 0,
            ]
          )
        : await pool.query(
            `update public.projects set number=$1, name=$2, category=$3, description=$4, stack=$5, link=$6, image=$7, sort_order=$8
             where id=$9 returning *`,
            [
              data.number,
              data.name,
              data.category,
              data.description,
              data.stack ?? [],
              data.link || null,
              data.image,
              data.sort_order ?? 0,
              data.id,
            ]
          );
      revalidatePath("/");
      return NextResponse.json({ data: res.rows[0] });
    }

    if (entity === "skill") {
      const isNew = String(data.id).startsWith("new-");
      const res = isNew
        ? await pool.query(
            `insert into public.skill_groups (title, icon_name, items, sort_order)
             values ($1,$2,$3,$4) returning *`,
            [data.title, data.icon_name, data.items ?? [], data.sort_order ?? 0]
          )
        : await pool.query(
            `update public.skill_groups set title=$1, icon_name=$2, items=$3, sort_order=$4
             where id=$5 returning *`,
            [
              data.title,
              data.icon_name,
              data.items ?? [],
              data.sort_order ?? 0,
              data.id,
            ]
          );
      revalidatePath("/");
      return NextResponse.json({ data: res.rows[0] });
    }

    if (entity === "experience") {
      const isNew = String(data.id).startsWith("new-");
      const res = isNew
        ? await pool.query(
            `insert into public.experiences (role, company, period, description, is_current, sort_order)
             values ($1,$2,$3,$4,$5,$6) returning *`,
            [
              data.role,
              data.company,
              data.period,
              data.description,
              Boolean(data.is_current),
              data.sort_order ?? 0,
            ]
          )
        : await pool.query(
            `update public.experiences set role=$1, company=$2, period=$3, description=$4, is_current=$5, sort_order=$6
             where id=$7 returning *`,
            [
              data.role,
              data.company,
              data.period,
              data.description,
              Boolean(data.is_current),
              data.sort_order ?? 0,
              data.id,
            ]
          );
      revalidatePath("/");
      return NextResponse.json({ data: res.rows[0] });
    }

    if (entity === "service") {
      const isNew = String(data.id).startsWith("new-");
      const res = isNew
        ? await pool.query(
            `insert into public.services (number, tag, title, description, stack, icon_name, visual_type, sort_order)
             values ($1,$2,$3,$4,$5,$6,$7,$8) returning *`,
            [
              data.number,
              data.tag,
              data.title,
              data.description,
              data.stack ?? [],
              data.icon_name ?? "Code2",
              data.visual_type ?? "fullstack",
              data.sort_order ?? 0,
            ]
          )
        : await pool.query(
            `update public.services set number=$1, tag=$2, title=$3, description=$4, stack=$5, icon_name=$6, visual_type=$7, sort_order=$8
             where id=$9 returning *`,
            [
              data.number,
              data.tag,
              data.title,
              data.description,
              data.stack ?? [],
              data.icon_name ?? "Code2",
              data.visual_type ?? "fullstack",
              data.sort_order ?? 0,
              data.id,
            ]
          );
      revalidatePath("/");
      return NextResponse.json({ data: res.rows[0] });
    }

    if (entity === "message_read") {
      await pool.query(
        "update public.contact_messages set is_read=$1 where id=$2",
        [Boolean(data.is_read), data.id]
      );
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Database error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const pool = await requireLocalAdmin();
  if (!pool) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { entity, id } = await request.json();
    const tableMap: Record<string, string> = {
      project: "public.projects",
      skill: "public.skill_groups",
      experience: "public.experiences",
      service: "public.services",
      message: "public.contact_messages",
    };
    const table = tableMap[entity];
    if (!table || !id) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    await pool.query(`delete from ${table} where id = $1`, [id]);
    if (entity !== "message") revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
