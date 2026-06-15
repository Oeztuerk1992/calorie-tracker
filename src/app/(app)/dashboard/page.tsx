import { createClient } from "@/lib/supabase/server";
import { MealForm } from "@/components/features/meal-form";
import { MealItem } from "@/components/features/meal-item";
import type { Meal } from "@/types/meal";

function today(): string {
  return new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, lokale Zeit
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const day = today();

  // RLS sorgt dafür, dass ausschließlich eigene Einträge geladen werden.
  const { data } = await supabase
    .from("meals")
    .select("*")
    .eq("eaten_on", day)
    .order("created_at", { ascending: false });

  const meals = (data ?? []) as Meal[];
  const total = meals.reduce((sum, m) => sum + m.calories, 0);

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl bg-emerald-600 p-6 text-white">
        <p className="text-sm opacity-90">Heute gegessen</p>
        <p className="text-4xl font-bold tabular-nums">{total} kcal</p>
        <p className="mt-1 text-sm opacity-90">
          {meals.length} {meals.length === 1 ? "Eintrag" : "Einträge"}
        </p>
      </section>

      <MealForm defaultDate={day} />

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">Heutige Einträge</h2>
        {meals.length === 0 ? (
          <p className="rounded-xl border border-dashed border-black/15 p-6 text-center text-sm text-black/50 dark:border-white/15 dark:text-white/50">
            Noch nichts erfasst. Füge deine erste Mahlzeit hinzu.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {meals.map((meal) => (
              <MealItem key={meal.id} meal={meal} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
