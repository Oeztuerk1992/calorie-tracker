-- Mahlzeiten-Tabelle. Jeder Eintrag gehört genau einem Nutzer (auth.users).
create table if not exists public.meals (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  name        text not null,
  calories    integer not null check (calories >= 0),
  portion     text not null,
  meal_type   text not null default 'snack'
                check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')),
  eaten_on    date not null default current_date,
  created_at  timestamptz not null default now()
);

create index if not exists meals_user_eaten_idx
  on public.meals (user_id, eaten_on desc);

-- Row Level Security: ein Nutzer darf ausschließlich seine eigenen Einträge
-- sehen, anlegen, ändern und löschen.
alter table public.meals enable row level security;

create policy "meals_select_own" on public.meals
  for select using (auth.uid() = user_id);

create policy "meals_insert_own" on public.meals
  for insert with check (auth.uid() = user_id);

create policy "meals_update_own" on public.meals
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "meals_delete_own" on public.meals
  for delete using (auth.uid() = user_id);
