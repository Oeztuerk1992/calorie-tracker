"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { MealType } from "@/types/meal";

const MEAL_TYPES: MealType[] = ["breakfast", "lunch", "dinner", "snack"];

export interface MealFormState {
  error: string | null;
}

function parseMeal(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const calories = Number(formData.get("calories"));
  const portion = String(formData.get("portion") ?? "").trim();
  const mealTypeRaw = String(formData.get("meal_type") ?? "snack");
  const eatenOn = String(formData.get("eaten_on") ?? "").trim();

  const meal_type: MealType = MEAL_TYPES.includes(mealTypeRaw as MealType)
    ? (mealTypeRaw as MealType)
    : "snack";

  return { name, calories, portion, meal_type, eaten_on: eatenOn };
}

function validate(meal: ReturnType<typeof parseMeal>): string | null {
  if (!meal.name) return "Bitte einen Namen eingeben.";
  if (!Number.isFinite(meal.calories) || meal.calories < 0)
    return "Bitte gültige Kalorien eingeben.";
  if (!meal.portion) return "Bitte eine Portionsgröße eingeben.";
  if (!meal.eaten_on) return "Bitte ein Datum wählen.";
  return null;
}

export async function createMeal(
  _prev: MealFormState,
  formData: FormData,
): Promise<MealFormState> {
  const meal = parseMeal(formData);
  const error = validate(meal);
  if (error) return { error };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Nicht angemeldet." };

  const { error: dbError } = await supabase
    .from("meals")
    .insert({ ...meal, calories: Math.round(meal.calories), user_id: user.id });

  if (dbError) return { error: "Speichern fehlgeschlagen." };

  revalidatePath("/dashboard");
  return { error: null };
}

export async function updateMeal(
  id: string,
  _prev: MealFormState,
  formData: FormData,
): Promise<MealFormState> {
  const meal = parseMeal(formData);
  const error = validate(meal);
  if (error) return { error };

  const supabase = await createClient();
  // RLS stellt sicher, dass nur eigene Einträge geändert werden.
  const { error: dbError } = await supabase
    .from("meals")
    .update({ ...meal, calories: Math.round(meal.calories) })
    .eq("id", id);

  if (dbError) return { error: "Aktualisieren fehlgeschlagen." };

  revalidatePath("/dashboard");
  return { error: null };
}

export async function deleteMeal(id: string): Promise<void> {
  const supabase = await createClient();
  await supabase.from("meals").delete().eq("id", id);
  revalidatePath("/dashboard");
}
