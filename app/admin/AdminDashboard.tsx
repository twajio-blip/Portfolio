"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  LogOut,
  Mail,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { createBrowserSupabase } from "@/lib/supabase/client";
import type {
  ExperienceItem,
  PortfolioData,
  ProjectItem,
  ServiceItem,
  SiteProfile,
  SkillGroup,
} from "@/lib/portfolio-data";
import type { ContactMessage } from "./page";

type Tab =
  | "profile"
  | "projects"
  | "skills"
  | "experience"
  | "services"
  | "messages";

export default function AdminDashboard({
  initialData,
  initialMessages,
  userEmail,
  isLocalMode = false,
}: {
  initialData: PortfolioData;
  initialMessages: ContactMessage[];
  userEmail: string;
  isLocalMode?: boolean;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [profile, setProfile] = useState<SiteProfile>(initialData.profile);
  const [projects, setProjects] = useState<ProjectItem[]>(initialData.projects);
  const [skills, setSkills] = useState<SkillGroup[]>(initialData.skills);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(
    initialData.experiences
  );
  const [services, setServices] = useState<ServiceItem[]>(initialData.services);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  async function revalidateSite() {
    await fetch("/api/revalidate", { method: "POST" }).catch(() => {});
  }

  async function uploadImage(file: File, folder: string): Promise<string | null> {
    if (isLocalMode) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        notify(`Upload failed: ${data.error ?? "Error"}`);
        return null;
      }
      return data.url as string;
    }

    const supabase = createBrowserSupabase();
    const ext = file.name.split(".").pop() || "png";
    const filePath = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage
      .from("portfolio")
      .upload(filePath, file, { upsert: true });

    if (error) {
      notify(`Upload failed: ${error.message}`);
      return null;
    }

    const { data } = supabase.storage.from("portfolio").getPublicUrl(filePath);
    return data.publicUrl;
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "profile", data: profile }),
      });
      const out = await res.json();
      setSaving(false);
      if (!res.ok) {
        notify(`Error: ${out.error ?? "Failed"}`);
        return;
      }
      notify("Profile saved to local PostgreSQL!");
      return;
    }

    const supabase = createBrowserSupabase();
    const { error } = await supabase
      .from("site_profile")
      .upsert({ ...profile, id: 1, updated_at: new Date().toISOString() });

    setSaving(false);
    if (error) {
      notify(`Error: ${error.message}`);
      return;
    }

    await revalidateSite();
    notify("Profile saved and published!");
  }

  async function saveProject(project: ProjectItem) {
    setSaving(true);

    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", data: project }),
      });
      const out = await res.json();
      setSaving(false);
      if (!res.ok) {
        notify(`Error: ${out.error ?? "Failed"}`);
        return;
      }
      if (out.data) {
        setProjects((prev) =>
          prev.map((p) => (p.id === project.id ? (out.data as ProjectItem) : p))
        );
      }
      notify(`Saved "${project.name}"!`);
      return;
    }

    const supabase = createBrowserSupabase();
    const isNew = project.id.startsWith("new-");

    const payload = {
      number: project.number,
      name: project.name,
      category: project.category,
      description: project.description,
      stack: project.stack,
      link: project.link || null,
      image: project.image,
      sort_order: project.sort_order,
    };

    const res = isNew
      ? await supabase.from("projects").insert([payload]).select().single()
      : await supabase
          .from("projects")
          .update(payload)
          .eq("id", project.id)
          .select()
          .single();

    setSaving(false);
    if (res.error) {
      notify(`Error: ${res.error.message}`);
      return;
    }

    if (res.data) {
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? (res.data as ProjectItem) : p))
      );
    }
    await revalidateSite();
    notify(`Saved "${project.name}"!`);
  }

  async function deleteProject(id: string) {
    if (id.startsWith("new-")) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", id }),
      });
      if (!res.ok) {
        notify("Delete failed.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("Project deleted.");
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      notify(`Error: ${error.message}`);
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    await revalidateSite();
    notify("Project deleted.");
  }

  async function saveSkill(group: SkillGroup) {
    setSaving(true);
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "skill", data: group }),
      });
      const out = await res.json();
      setSaving(false);
      if (!res.ok) {
        notify(`Error: ${out.error ?? "Failed"}`);
        return;
      }
      if (out.data) {
        setSkills((prev) =>
          prev.map((s) => (s.id === group.id ? (out.data as SkillGroup) : s))
        );
      }
      notify(`Saved "${group.title}"!`);
      return;
    }
    const supabase = createBrowserSupabase();
    const isNew = group.id.startsWith("new-");
    const payload = {
      title: group.title,
      icon_name: group.icon_name,
      items: group.items,
      sort_order: group.sort_order,
    };

    const res = isNew
      ? await supabase.from("skill_groups").insert([payload]).select().single()
      : await supabase
          .from("skill_groups")
          .update(payload)
          .eq("id", group.id)
          .select()
          .single();

    setSaving(false);
    if (res.error) {
      notify(`Error: ${res.error.message}`);
      return;
    }
    if (res.data) {
      setSkills((prev) =>
        prev.map((s) => (s.id === group.id ? (res.data as SkillGroup) : s))
      );
    }
    await revalidateSite();
    notify(`Saved "${group.title}"!`);
  }

  async function deleteSkill(id: string) {
    if (id.startsWith("new-")) {
      setSkills((prev) => prev.filter((s) => s.id !== id));
      return;
    }
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "skill", id }),
      });
      if (!res.ok) {
        notify("Delete failed.");
        return;
      }
      setSkills((prev) => prev.filter((s) => s.id !== id));
      notify("Skill group deleted.");
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase.from("skill_groups").delete().eq("id", id);
    if (error) {
      notify(`Error: ${error.message}`);
      return;
    }
    setSkills((prev) => prev.filter((s) => s.id !== id));
    await revalidateSite();
    notify("Skill group deleted.");
  }

  async function saveExperience(exp: ExperienceItem) {
    setSaving(true);
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "experience", data: exp }),
      });
      const out = await res.json();
      setSaving(false);
      if (!res.ok) {
        notify(`Error: ${out.error ?? "Failed"}`);
        return;
      }
      if (out.data) {
        setExperiences((prev) =>
          prev.map((x) => (x.id === exp.id ? (out.data as ExperienceItem) : x))
        );
      }
      notify(`Saved "${exp.role}"!`);
      return;
    }
    const supabase = createBrowserSupabase();
    const isNew = exp.id.startsWith("new-");
    const payload = {
      role: exp.role,
      company: exp.company,
      period: exp.period,
      description: exp.description,
      is_current: exp.is_current,
      sort_order: exp.sort_order,
    };

    const res = isNew
      ? await supabase.from("experiences").insert([payload]).select().single()
      : await supabase
          .from("experiences")
          .update(payload)
          .eq("id", exp.id)
          .select()
          .single();

    setSaving(false);
    if (res.error) {
      notify(`Error: ${res.error.message}`);
      return;
    }
    if (res.data) {
      setExperiences((prev) =>
        prev.map((x) => (x.id === exp.id ? (res.data as ExperienceItem) : x))
      );
    }
    await revalidateSite();
    notify(`Saved "${exp.role}"!`);
  }

  async function deleteExperience(id: string) {
    if (id.startsWith("new-")) {
      setExperiences((prev) => prev.filter((x) => x.id !== id));
      return;
    }
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "experience", id }),
      });
      if (!res.ok) {
        notify("Delete failed.");
        return;
      }
      setExperiences((prev) => prev.filter((x) => x.id !== id));
      notify("Experience deleted.");
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) {
      notify(`Error: ${error.message}`);
      return;
    }
    setExperiences((prev) => prev.filter((x) => x.id !== id));
    await revalidateSite();
    notify("Experience deleted.");
  }

  async function saveService(srv: ServiceItem) {
    setSaving(true);
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "service", data: srv }),
      });
      const out = await res.json();
      setSaving(false);
      if (!res.ok) {
        notify(`Error: ${out.error ?? "Failed"}`);
        return;
      }
      if (out.data) {
        setServices((prev) =>
          prev.map((s) => (s.id === srv.id ? (out.data as ServiceItem) : s))
        );
      }
      notify(`Saved "${srv.title}"!`);
      return;
    }
    const supabase = createBrowserSupabase();
    const isNew = srv.id.startsWith("new-");
    const payload = {
      number: srv.number,
      tag: srv.tag,
      title: srv.title,
      description: srv.description,
      stack: srv.stack,
      icon_name: srv.icon_name,
      visual_type: srv.visual_type,
      sort_order: srv.sort_order,
    };

    const res = isNew
      ? await supabase.from("services").insert([payload]).select().single()
      : await supabase
          .from("services")
          .update(payload)
          .eq("id", srv.id)
          .select()
          .single();

    setSaving(false);
    if (res.error) {
      notify(`Error: ${res.error.message}`);
      return;
    }
    if (res.data) {
      setServices((prev) =>
        prev.map((s) => (s.id === srv.id ? (res.data as ServiceItem) : s))
      );
    }
    await revalidateSite();
    notify(`Saved "${srv.title}"!`);
  }

  async function deleteService(id: string) {
    if (id.startsWith("new-")) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      return;
    }
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "service", id }),
      });
      if (!res.ok) {
        notify("Delete failed.");
        return;
      }
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify("Service deleted.");
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) {
      notify(`Error: ${error.message}`);
      return;
    }
    setServices((prev) => prev.filter((s) => s.id !== id));
    await revalidateSite();
    notify("Service deleted.");
  }

  async function toggleMessageRead(msg: ContactMessage) {
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "message_read",
          data: { id: msg.id, is_read: !msg.is_read },
        }),
      });
      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === msg.id ? { ...m, is_read: !m.is_read } : m
          )
        );
      }
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: !msg.is_read })
      .eq("id", msg.id);
    if (!error) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: !m.is_read } : m))
      );
    }
  }

  async function deleteMessage(id: string) {
    if (isLocalMode) {
      const res = await fetch("/api/admin", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "message", id }),
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
        notify("Message deleted.");
      }
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);
    if (!error) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      notify("Message deleted.");
    }
  }

  async function handleSignOut() {
    if (isLocalMode) {
      await fetch("/api/auth/local", { method: "DELETE" });
      router.push("/login");
      router.refresh();
      return;
    }
    const supabase = createBrowserSupabase();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none";

  const tabs: { id: Tab; label: string }[] = [
    { id: "profile", label: "Profile & Hero" },
    { id: "projects", label: `Projects (${projects.length})` },
    { id: "skills", label: `Skills (${skills.length})` },
    { id: "experience", label: `Experience (${experiences.length})` },
    { id: "services", label: `Services (${services.length})` },
    {
      id: "messages",
      label: `Messages (${messages.filter((m) => !m.is_read).length} new)`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#060b10] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Top Bar */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-2xl font-bold">
              Portfolio <span className="text-emerald-300">Admin</span>
            </h1>
            <p className="text-xs text-white/50">Signed in as {userEmail}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/80 transition hover:border-emerald-400/50 hover:text-white"
            >
              View Live Site <ExternalLink size={13} />
            </Link>

            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-200 transition hover:bg-rose-500/20"
            >
              <LogOut size={13} /> Sign Out
            </button>
          </div>
        </header>

        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/15 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 size={16} /> {toast}
          </div>
        )}

        {/* Tabs */}
        <nav className="mb-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                activeTab === tab.id
                  ? "bg-emerald-400 text-[#06110f]"
                  : "border border-white/10 bg-white/[0.03] text-white/70 hover:border-emerald-400/40 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* PROFILE TAB */}
        {activeTab === "profile" && (
          <form
            onSubmit={saveProfile}
            className="space-y-6 rounded-2xl border border-white/10 bg-[#071215]/80 p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-white/60">Name</label>
                <input
                  className={inputClass}
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">Role</label>
                <input
                  className={inputClass}
                  value={profile.role}
                  onChange={(e) =>
                    setProfile({ ...profile, role: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">
                  Availability Text
                </label>
                <input
                  className={inputClass}
                  value={profile.availability_text}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      availability_text: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">
                  Availability Subtext
                </label>
                <input
                  className={inputClass}
                  value={profile.availability_subtext}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      availability_subtext: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">
                  Location
                </label>
                <input
                  className={inputClass}
                  value={profile.location}
                  onChange={(e) =>
                    setProfile({ ...profile, location: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">
                  Contact Email
                </label>
                <input
                  className={inputClass}
                  value={profile.contact_email}
                  onChange={(e) =>
                    setProfile({ ...profile, contact_email: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">
                  GitHub URL
                </label>
                <input
                  className={inputClass}
                  value={profile.github_url}
                  onChange={(e) =>
                    setProfile({ ...profile, github_url: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/60">
                  Portrait Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    className={inputClass}
                    value={profile.portrait_url}
                    onChange={(e) =>
                      setProfile({ ...profile, portrait_url: e.target.value })
                    }
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-3 text-xs text-emerald-200 hover:bg-emerald-400/20">
                    <Upload size={14} /> Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await uploadImage(file, "profile");
                        if (url) setProfile({ ...profile, portrait_url: url });
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-white/60">
                Hero Bio
              </label>
              <textarea
                rows={3}
                className={inputClass}
                value={profile.hero_bio}
                onChange={(e) =>
                  setProfile({ ...profile, hero_bio: e.target.value })
                }
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-white/60">
                About Paragraphs (one per line)
              </label>
              <textarea
                rows={6}
                className={inputClass}
                value={profile.about_paragraphs.join("\n")}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    about_paragraphs: e.target.value
                      .split("\n")
                      .filter((line) => line.trim() !== ""),
                  })
                }
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-[#06110f] hover:bg-emerald-300 disabled:opacity-50"
            >
              <Save size={15} /> {saving ? "Saving..." : "Save Profile"}
            </button>
          </form>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="space-y-5">
            <button
              onClick={() =>
                setProjects((prev) => [
                  ...prev,
                  {
                    id: `new-${Date.now()}`,
                    number: String(prev.length + 1).padStart(2, "0"),
                    name: "New Project",
                    category: "Full-Stack Development",
                    description: "",
                    stack: ["Next.js", "TypeScript"],
                    link: "",
                    image: "/project/rarlift.jpeg",
                    sort_order: prev.length + 1,
                  },
                ])
              }
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/20"
            >
              <Plus size={14} /> Add Project
            </button>

            {projects.map((project) => (
              <div
                key={project.id}
                className="space-y-4 rounded-2xl border border-white/10 bg-[#071215]/80 p-6"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <input
                    className={inputClass}
                    placeholder="Number (01)"
                    value={project.number}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) =>
                          p.id === project.id
                            ? { ...p, number: e.target.value }
                            : p
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Project Name"
                    value={project.name}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) =>
                          p.id === project.id
                            ? { ...p, name: e.target.value }
                            : p
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Category"
                    value={project.category}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) =>
                          p.id === project.id
                            ? { ...p, category: e.target.value }
                            : p
                        )
                      )
                    }
                  />
                </div>

                <textarea
                  rows={2}
                  className={inputClass}
                  placeholder="Description"
                  value={project.description}
                  onChange={(e) =>
                    setProjects((prev) =>
                      prev.map((p) =>
                        p.id === project.id
                          ? { ...p, description: e.target.value }
                          : p
                      )
                    )
                  }
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={inputClass}
                    placeholder="Live URL (optional)"
                    value={project.link ?? ""}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) =>
                          p.id === project.id
                            ? { ...p, link: e.target.value || null }
                            : p
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Tech stack (comma separated)"
                    value={project.stack.join(", ")}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) =>
                          p.id === project.id
                            ? {
                                ...p,
                                stack: e.target.value
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        )
                      )
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <input
                    className={`${inputClass} flex-1`}
                    placeholder="Image path or URL"
                    value={project.image}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) =>
                          p.id === project.id
                            ? { ...p, image: e.target.value }
                            : p
                        )
                      )
                    }
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-2 text-xs text-emerald-200 hover:bg-emerald-400/20">
                    <Upload size={14} /> Upload Screenshot
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await uploadImage(file, "projects");
                        if (url) {
                          setProjects((prev) =>
                            prev.map((p) =>
                              p.id === project.id ? { ...p, image: url } : p
                            )
                          );
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => saveProject(project)}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2 text-xs font-semibold text-[#06110f] hover:bg-emerald-300"
                  >
                    <Save size={13} /> Save
                  </button>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs text-rose-200 hover:bg-rose-500/20"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SKILLS TAB */}
        {activeTab === "skills" && (
          <div className="space-y-5">
            <button
              onClick={() =>
                setSkills((prev) => [
                  ...prev,
                  {
                    id: `new-${Date.now()}`,
                    title: "New Skill Group",
                    icon_name: "Code2",
                    items: ["React"],
                    sort_order: prev.length + 1,
                  },
                ])
              }
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/20"
            >
              <Plus size={14} /> Add Skill Group
            </button>

            {skills.map((group) => (
              <div
                key={group.id}
                className="space-y-4 rounded-2xl border border-white/10 bg-[#071215]/80 p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={inputClass}
                    placeholder="Group Title"
                    value={group.title}
                    onChange={(e) =>
                      setSkills((prev) =>
                        prev.map((s) =>
                          s.id === group.id
                            ? { ...s, title: e.target.value }
                            : s
                        )
                      )
                    }
                  />
                  <select
                    className={inputClass}
                    value={group.icon_name}
                    onChange={(e) =>
                      setSkills((prev) =>
                        prev.map((s) =>
                          s.id === group.id
                            ? { ...s, icon_name: e.target.value }
                            : s
                        )
                      )
                    }
                  >
                    <option value="Code2">Code2</option>
                    <option value="Terminal">Terminal</option>
                    <option value="Database">Database</option>
                    <option value="Layers">Layers</option>
                  </select>
                </div>

                <input
                  className={inputClass}
                  placeholder="Items (comma separated)"
                  value={group.items.join(", ")}
                  onChange={(e) =>
                    setSkills((prev) =>
                      prev.map((s) =>
                        s.id === group.id
                          ? {
                              ...s,
                              items: e.target.value
                                .split(",")
                                .map((i) => i.trim())
                                .filter(Boolean),
                            }
                          : s
                      )
                    )
                  }
                />

                <div className="flex gap-3">
                  <button
                    onClick={() => saveSkill(group)}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2 text-xs font-semibold text-[#06110f] hover:bg-emerald-300"
                  >
                    <Save size={13} /> Save
                  </button>
                  <button
                    onClick={() => deleteSkill(group.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs text-rose-200 hover:bg-rose-500/20"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === "experience" && (
          <div className="space-y-5">
            <button
              onClick={() =>
                setExperiences((prev) => [
                  ...prev,
                  {
                    id: `new-${Date.now()}`,
                    role: "New Role",
                    company: "Company Name",
                    period: "2026 – Present",
                    description: "",
                    is_current: false,
                    sort_order: prev.length + 1,
                  },
                ])
              }
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/20"
            >
              <Plus size={14} /> Add Experience
            </button>

            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="space-y-4 rounded-2xl border border-white/10 bg-[#071215]/80 p-6"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <input
                    className={inputClass}
                    placeholder="Role"
                    value={exp.role}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((x) =>
                          x.id === exp.id ? { ...x, role: e.target.value } : x
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((x) =>
                          x.id === exp.id
                            ? { ...x, company: e.target.value }
                            : x
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Period"
                    value={exp.period}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((x) =>
                          x.id === exp.id
                            ? { ...x, period: e.target.value }
                            : x
                        )
                      )
                    }
                  />
                </div>

                <textarea
                  rows={2}
                  className={inputClass}
                  placeholder="Description"
                  value={exp.description}
                  onChange={(e) =>
                    setExperiences((prev) =>
                      prev.map((x) =>
                        x.id === exp.id
                          ? { ...x, description: e.target.value }
                          : x
                      )
                    )
                  }
                />

                <label className="inline-flex items-center gap-2 text-xs text-white/80">
                  <input
                    type="checkbox"
                    checked={exp.is_current}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((x) =>
                          x.id === exp.id
                            ? { ...x, is_current: e.target.checked }
                            : x
                        )
                      )
                    }
                  />
                  Current role
                </label>

                <div className="flex gap-3">
                  <button
                    onClick={() => saveExperience(exp)}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2 text-xs font-semibold text-[#06110f] hover:bg-emerald-300"
                  >
                    <Save size={13} /> Save
                  </button>
                  <button
                    onClick={() => deleteExperience(exp.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs text-rose-200 hover:bg-rose-500/20"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <div className="space-y-5">
            <button
              onClick={() =>
                setServices((prev) => [
                  ...prev,
                  {
                    id: `new-${Date.now()}`,
                    number: String(prev.length + 1).padStart(2, "0"),
                    tag: "SERVICE",
                    title: "New Service",
                    description: "",
                    stack: ["React"],
                    icon_name: "Code2",
                    visual_type: "fullstack",
                    sort_order: prev.length + 1,
                  },
                ])
              }
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/20"
            >
              <Plus size={14} /> Add Service
            </button>

            {services.map((srv) => (
              <div
                key={srv.id}
                className="space-y-4 rounded-2xl border border-white/10 bg-[#071215]/80 p-6"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <input
                    className={inputClass}
                    placeholder="Number"
                    value={srv.number}
                    onChange={(e) =>
                      setServices((prev) =>
                        prev.map((s) =>
                          s.id === srv.id ? { ...s, number: e.target.value } : s
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Tag"
                    value={srv.tag}
                    onChange={(e) =>
                      setServices((prev) =>
                        prev.map((s) =>
                          s.id === srv.id ? { ...s, tag: e.target.value } : s
                        )
                      )
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Title"
                    value={srv.title}
                    onChange={(e) =>
                      setServices((prev) =>
                        prev.map((s) =>
                          s.id === srv.id ? { ...s, title: e.target.value } : s
                        )
                      )
                    }
                  />
                </div>

                <textarea
                  rows={2}
                  className={inputClass}
                  placeholder="Description"
                  value={srv.description}
                  onChange={(e) =>
                    setServices((prev) =>
                      prev.map((s) =>
                        s.id === srv.id
                          ? { ...s, description: e.target.value }
                          : s
                      )
                    )
                  }
                />

                <input
                  className={inputClass}
                  placeholder="Stack (comma separated)"
                  value={srv.stack.join(", ")}
                  onChange={(e) =>
                    setServices((prev) =>
                      prev.map((s) =>
                        s.id === srv.id
                          ? {
                              ...s,
                              stack: e.target.value
                                .split(",")
                                .map((i) => i.trim())
                                .filter(Boolean),
                            }
                          : s
                      )
                    )
                  }
                />

                <div className="flex gap-3">
                  <button
                    onClick={() => saveService(srv)}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2 text-xs font-semibold text-[#06110f] hover:bg-emerald-300"
                  >
                    <Save size={13} /> Save
                  </button>
                  <button
                    onClick={() => deleteService(srv.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs text-rose-200 hover:bg-rose-500/20"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MESSAGES TAB */}
        {activeTab === "messages" && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#071215]/80 p-8 text-center text-sm text-white/50">
                No contact messages yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-2xl border p-5 ${
                    msg.is_read
                      ? "border-white/10 bg-[#071215]/60"
                      : "border-emerald-400/40 bg-emerald-400/[0.06]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Mail size={15} className="text-emerald-300" />
                      <span className="font-semibold">{msg.name}</span>
                      <span className="text-xs text-white/50">
                        ({msg.email})
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleMessageRead(msg)}
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75 hover:border-emerald-400/50"
                      >
                        {msg.is_read ? "Mark Unread" : "Mark Read"}
                      </button>
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 text-xs text-rose-200 hover:bg-rose-500/20"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
