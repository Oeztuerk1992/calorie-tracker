# Kalorien-Tracker

Mahlzeiten erfassen, Kalorien tracken und kontrolliert essen.
Next.js (App Router) + TypeScript + Tailwind + Supabase.

## Features

- Registrierung & Login (Supabase Auth)
- Jeder Nutzer sieht/bearbeitet ausschließlich eigene Einträge (Row Level Security)
- Mahlzeiten anlegen, bearbeiten, löschen (Name, Kalorien, Portion, Typ, Datum)
- Tagesübersicht mit Kalorien-Summe

## Setup

1. **Abhängigkeiten installieren**
   ```bash
   npm install
   ```

2. **Supabase-Projekt anlegen** (https://supabase.com) und das Schema einspielen:
   - SQL Editor öffnen, Inhalt von [`supabase/schema.sql`](supabase/schema.sql) ausführen.
   - Unter *Authentication → Providers → Email*: für die lokale Entwicklung
     "Confirm email" deaktivieren, damit der Login direkt nach der Registrierung
     funktioniert. (Sonst muss erst die Bestätigungs-Mail geklickt werden.)

3. **Env-Datei anlegen** – `.env.local.example` nach `.env.local` kopieren und füllen:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
   (URL + anon key: Supabase → Project Settings → API.)

4. **Dev-Server starten**
   ```bash
   npm run dev
   ```
   → http://localhost:3000

## Architektur

- `src/proxy.ts` – schützt Routen, leitet Nicht-Eingeloggte zu `/login`
- `src/lib/supabase/` – Browser-/Server-/Proxy-Clients
- `src/app/(auth)/` – Login & Registrierung (Server Actions in `actions.ts`)
- `src/app/(app)/` – geschützter Bereich, Dashboard + Mahlzeiten-Actions
- `src/components/features/` – Formulare und Listen-Komponenten
