"use client";

import { useActionState, useState } from "react";
import {
  updateMeal,
  deleteMeal,
  type MealFormState,
} from "@/app/(app)/meals/actions";
import { MEAL_TYPE_LABELS, type Meal, type MealType } from "@/types/meal";

const MEAL_TYPES = Object.keys(MEAL_TYPE_LABELS) as MealType[];

export function MealItem({ meal }: { meal: Meal }) {
  const [editing, setEditing] = useState(false);

  const [state, formAction, pending] = useActionState<MealFormState, FormData>(
    async (prev, formData) => {
      const result = await updateMeal(meal.id, prev, formData);
      if (!result.error) setEditing(false);
      return result;
    },
    { error: null },
  );

  if (editing) {
    return (
      <li className="rounded-xl border border-emerald-300 bg-white p-4 dark:bg-neutral-900">
        <form action={formAction} className="flex flex-col gap-3">
          <input
            name="name"
            defaultValue={meal.name}
            required
            className="rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-neutral-800"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              name="calories"
              type="number"
              min={0}
              defaultValue={meal.calories}
              required
              className="rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-neutral-800"
            />
            <input
              name="portion"
              defaultValue={meal.portion}
              required
              className="rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-neutral-800"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              name="meal_type"
              defaultValue={meal.meal_type}
              className="rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-neutral-800"
            >
              {MEAL_TYPES.map((t) => (
                <option key={t} value={t}>
                  {MEAL_TYPE_LABELS[t]}
                </option>
              ))}
            </select>
            <input
              name="eaten_on"
              type="date"
              defaultValue={meal.eaten_on}
              required
              className="rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-neutral-800"
            />
          </div>
          {state.error && (
            <p role="alert" className="text-sm text-red-600">
              {state.error}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              Speichern
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-black/60 hover:bg-black/5 dark:text-white/60 dark:hover:bg-white/10"
            >
              Abbrechen
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="flex items-center justify-between rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900">
      <div>
        <p className="font-medium">{meal.name}</p>
        <p className="text-sm text-black/60 dark:text-white/60">
          {MEAL_TYPE_LABELS[meal.meal_type]} · {meal.portion}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-semibold tabular-nums">{meal.calories} kcal</span>
        <button
          type="button"
          onClick={() => setEditing(true)}
          aria-label="Bearbeiten"
          className="rounded-lg px-2 py-1 text-sm hover:bg-black/5 dark:hover:bg-white/10"
        >
          ✏️
        </button>
        <form action={deleteMeal.bind(null, meal.id)}>
          <button
            type="submit"
            aria-label="Löschen"
            className="rounded-lg px-2 py-1 text-sm hover:bg-red-50 dark:hover:bg-red-950"
          >
            🗑️
          </button>
        </form>
      </div>
    </li>
  );
}
