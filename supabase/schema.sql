-- Treeline Forestry content and lead tables.
-- Run in a Treeline-owned Supabase project. Enable the private Storage bucket
-- `quote-photos` in the dashboard (no public access). Leads have no public select.

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  summary text,
  body_md text,
  sort int default 0,
  published boolean default false
);

create table if not exists towns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  intro_md text,
  sort int default 0,
  published boolean default false
);

create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer_md text not null,
  page text not null,
  source_url text,
  sort int default 0,
  published boolean default true
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  author_display text,
  rating int check (rating between 1 and 5),
  body text not null,
  source text default 'google',
  source_url text,
  review_date date,
  approved boolean default false
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  first_name text not null,
  last_name text,
  phone text not null,
  email text,
  property_address text,
  town text,
  service text,
  urgency text check (urgency in ('routine','soon','urgent_storm')),
  description text,
  photo_paths text[],
  newsletter_opt_in boolean default false,
  status text default 'new'
);

alter table services enable row level security;
alter table towns enable row level security;
alter table faqs enable row level security;
alter table reviews enable row level security;
alter table leads enable row level security;

create policy "public read published services" on services for select using (published);
create policy "public read published towns" on towns for select using (published);
create policy "public read published faqs" on faqs for select using (published);
create policy "public read approved reviews" on reviews for select using (approved);

-- Seed from the Dec 4, 2026 inventory. Carbondale is the only published town page.
insert into services (slug, name, summary, sort, published) values
  ('tree-pruning', 'Tree Pruning', 'Improve tree structure, encourage healthy growth, maintain clearances, and address potential safety concerns with professional pruning tailored to your trees and property.', 1, true),
  ('tree-removal', 'Tree Removal', 'When removal is necessary, our team uses professional climbing and rigging techniques to manage tree sections carefully. Crane-assisted removal may be used for suitable projects when needed.', 2, true),
  ('plant-health-care', 'Plant Health Care', 'Support healthier trees through a holistic approach to plant health. We evaluate growing conditions, soil nutrition, pests, diseases, and environmental stressors to identify potential problems and develop treatment strategies.', 3, true),
  ('cabling-bracing', 'Cabling & Bracing', 'Some structurally vulnerable trees may benefit from additional support. Our arborists assess tree structure, explain available options, and recommend suitable cabling or bracing where appropriate.', 4, true),
  ('fuel-mitigation-defensible-space', 'Wildfire Fuel Mitigation', 'Help reduce vegetation-related wildfire risks around your property through targeted thinning, clearance pruning, deadwood removal, and other agreed-upon mitigation work.', 5, true),
  ('tree-risk-assessment', 'Tree Risk Assessment & Mitigation', 'Understand potential tree hazards with a professional assessment. We evaluate structural concerns and site conditions, explain our findings, and recommend practical next steps.', 6, true),
  ('storm-emergency-tree-service', 'Storm Damage & Emergency Response', 'Storm-damaged, fallen, or actively failing trees can create urgent safety concerns. Contact Treeline Forestry to discuss your situation and arrange a response based on the urgency, site conditions, and crew availability.', 7, true),
  ('arborist-consultation', 'Arborist Consultation', 'Get guidance for tree protection, planting, construction projects, HOA properties, and tree management planning. We help you understand your options and determine an appropriate course of action.', 8, true)
on conflict (slug) do nothing;

insert into towns (slug, name, sort, published) values
  ('aspen', 'Aspen', 1, false),
  ('carbondale', 'Carbondale', 2, true),
  ('snowmass-village', 'Snowmass Village', 3, false),
  ('woody-creek', 'Woody Creek', 4, false),
  ('basalt', 'Basalt', 5, false),
  ('new-castle', 'New Castle', 6, false),
  ('old-snowmass', 'Old Snowmass', 7, false),
  ('el-jebel', 'El Jebel', 8, false),
  ('redstone', 'Redstone', 9, false),
  ('glenwood-springs', 'Glenwood Springs', 10, false),
  ('marble', 'Marble', 11, false)
on conflict (slug) do nothing;
