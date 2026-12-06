-- Local PostgreSQL Schema & Initial Seed (no Supabase-specific auth/storage)

create table if not exists public.site_profile (
  id integer primary key default 1 check (id = 1),
  name text not null,
  role text not null,
  availability_text text not null,
  availability_subtext text not null,
  hero_eyebrow text not null,
  hero_headline_prefix text not null,
  hero_headline_highlight text not null,
  hero_headline_suffix text not null,
  hero_bio text not null,
  location text not null,
  portrait_url text not null,
  about_paragraphs jsonb not null default '[]'::jsonb,
  about_highlights jsonb not null default '[]'::jsonb,
  contact_email text not null,
  github_url text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.skill_groups (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  icon_name text not null default 'Code2',
  items text[] not null default '{}',
  sort_order integer not null default 0
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text not null,
  description text not null,
  is_current boolean not null default false,
  sort_order integer not null default 0
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  number text not null,
  name text not null,
  category text not null,
  description text not null,
  stack text[] not null default '{}',
  link text,
  image text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  number text not null,
  tag text not null,
  title text not null,
  description text not null,
  stack text[] not null default '{}',
  icon_name text not null default 'Code2',
  visual_type text not null default 'fullstack',
  sort_order integer not null default 0
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Seed site_profile
insert into public.site_profile (
  id, name, role, availability_text, availability_subtext,
  hero_eyebrow, hero_headline_prefix, hero_headline_highlight, hero_headline_suffix,
  hero_bio, location, portrait_url, about_paragraphs, about_highlights,
  contact_email, github_url
) values (
  1,
  'WAJIO TAUSIF',
  'Full-Stack Developer',
  'Open to opportunities',
  'Freelance / Full-time roles',
  'Building for the web',
  'Turning ideas into',
  'powerful',
  'digital experiences.',
  'I''m a Full-Stack Web Developer focused on building modern, scalable applications. From intuitive React interfaces to robust Laravel backends, I bring ideas to life with clean code and thoughtful engineering.',
  'Dhaka, Bangladesh',
  '/pic.jpg',
  '[
    "I''m Wajio Tausif—a Software Developer who enjoys working across the full stack and bringing ideas to life through thoughtful engineering.",
    "Currently, I''m part of the development team at DataDSS Ltd., where I work on real-world software projects and business applications. I''ve also developed independent client projects, gaining experience in building applications around practical requirements.",
    "My work spans the entire development process—from creating responsive interfaces with React and Next.js to developing backend functionality with Laravel, designing database-driven features, and integrating REST APIs. I focus on writing maintainable code and building applications that are reliable, useful, and easy to work with.",
    "I''m always looking to deepen my technical knowledge, improve the way I approach problems, and take on challenges that help me grow as an engineer."
  ]'::jsonb,
  '[
    {
      "icon": "Code2",
      "title": "Full-Stack Engineering",
      "description": "Building complete web applications, connecting polished interfaces with dependable backend systems."
    },
    {
      "icon": "BriefcaseBusiness",
      "title": "Production Experience",
      "description": "Contributing to real-world projects, business applications, and collaborative development workflows."
    },
    {
      "icon": "Database",
      "title": "Practical Problem Solving",
      "description": "Working with APIs, databases, and application logic to turn business requirements into working software."
    }
  ]'::jsonb,
  'YOUR_EMAIL@example.com',
  'https://github.com/twajio-blip'
) on conflict (id) do nothing;

-- Seed skill_groups if empty
insert into public.skill_groups (title, icon_name, items, sort_order)
select * from (values
  ('Frontend', 'Code2', array['HTML','CSS','JavaScript','React','Next.js','Tailwind CSS'], 1),
  ('Backend', 'Terminal', array['PHP','Laravel','REST APIs','Authentication','RBAC'], 2),
  ('Database', 'Database', array['MySQL','PostgreSQL','SQL','Database Design'], 3),
  ('Tools & Workflow', 'Layers', array['Git','GitHub','Postman','cPanel','Vercel'], 4)
) as v(title, icon_name, items, sort_order)
where not exists (select 1 from public.skill_groups);

-- Seed experiences if empty
insert into public.experiences (role, company, period, description, is_current, sort_order)
select * from (values
  ('Software Developer', 'DataDSS Ltd', 'July 2026 – Present', 'Working on business applications, POS and ERP systems, application maintenance, feature development, API integration, debugging and database-related tasks.', true, 1),
  ('Web Development Intern', 'DataDSS Ltd', 'January 2026 – June 2026', 'Gained practical experience in web development, working with application features, frontend and backend workflows, debugging and database-driven systems.', false, 2)
) as v(role, company, period, description, is_current, sort_order)
where not exists (select 1 from public.experiences);

-- Seed projects if empty
insert into public.projects (number, name, category, description, stack, link, image, sort_order)
select * from (values
  ('01', 'RarLift', 'Full-Stack Development', 'A complete business platform developed independently, covering frontend, backend, database architecture, APIs, authentication and administration.', array['Laravel','PHP','MySQL','JavaScript'], 'https://rarlift.com.bd', '/project/rarlift.jpeg', 1),
  ('02', 'LightPOS', 'Business Management System', 'A dealer management and POS system featuring streamlined sales workflows, automatic customer and product handling, reports and due management.', array['Laravel','PHP','MySQL','JavaScript'], 'https://minipos-sigma.vercel.app/', '/project/mini-pos.jpeg', 2),
  ('03', 'Janata Ship Builders', 'Business Website', 'A client project developed independently, including frontend, backend, database, administration panel and deployment.', array['Laravel','PHP','MySQL','JavaScript'], 'https://janatashipbuilders.com', '/project/janata-ship-builder.jpeg', 3),
  ('04', 'Mashiat International', 'Business Website', 'A full-stack business website built independently with backend functionality, database integration and an administration panel.', array['Laravel','PHP','MySQL','JavaScript'], 'https://mashiatinternational.com', '/project/Mashihaat.jpeg', 4),
  ('05', 'Matendes Marketplace', 'Team Development', 'Worked on transforming a Laravel Blade marketplace into a React-based application, integrating APIs and supporting multiple user modules.', array['Laravel','React','REST API','MySQL'], null, '/project/matendes.jpeg', 5),
  ('06', 'AI Resume & Job Recruiter', 'University Thesis Project', 'A collaborative recruitment platform with resume building, job applications, employer hiring workflows, meetings and task management.', array['Laravel','React','MySQL','REST API'], 'https://ai-resume-job-recruiter.vercel.app', '/project/Resume Builder.jpeg', 6)
) as v(number, name, category, description, stack, link, image, sort_order)
where not exists (select 1 from public.projects);

-- Seed services if empty
insert into public.services (number, tag, title, description, stack, icon_name, visual_type, sort_order)
select * from (values
  ('01', 'FULL-STACK', 'Full-Stack Web Development', 'Building complete web applications, combining modern frontend interfaces with robust backend functionality.', array['React','Next.js','Laravel','PHP'], 'Code2', 'fullstack', 1),
  ('02', 'BACKEND', 'Backend & API Development', 'Developing server-side logic, REST APIs, authentication systems, authorization, and business workflows.', array['Laravel','PHP','REST APIs','RBAC'], 'Server', 'backend', 2),
  ('03', 'DATA', 'Database Design & Integration', 'Designing relational databases, managing application data, building relationships, and integrating databases with backend systems.', array['MySQL','PostgreSQL','SQL'], 'Database', 'database', 3),
  ('04', 'BUSINESS', 'Business Application Development', 'Developing practical business solutions such as management systems, inventory applications, POS functionality, and database-driven platforms.', array['Laravel','PHP','React','MySQL'], 'Briefcase', 'business', 4)
) as v(number, tag, title, description, stack, icon_name, visual_type, sort_order)
where not exists (select 1 from public.services);
