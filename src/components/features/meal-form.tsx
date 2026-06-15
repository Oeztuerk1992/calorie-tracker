"use client";

import { useActionState, useRef } from "react";
import { createMeal, type MealFormState } from "@/app/(app)/meals/actions";
import { MEAL_TYPE_LABELS, type MealType } from "@/types/meal";

const MEAL_TYPES = Object.keys(MEAL_TYPE_LABELS) as MealType[];

interface MealFormProps {
  defaultDate: string;
}

export function MealForm({ defaultDate }: MealFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, pending] = useActionState<MealFormState, FormData>(
    async (prev, formData) => {
      const result = await createMeal(prev, formData);
      if (!result.error) formRef.current?.reset();
      return result;
    },
    { error: null },
  );

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-900"
    >
      <h2 className="font-semibold">Mahlzeit hinzufügen</h2>

      <input
        name="name"
        placeholder="Was hast du gegessen?"
        required
        className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          name="calories"
          type="number"
          min={0}
          placeholder="Kalorien (kcal)"
          required
          className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
        />
        <input
          name="portion"
          placeholder="Portion (z.B. 150g)"
          required
          className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <select
          name="meal_type"
          defaultValue="snack"
          className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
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
          defaultValue={defaultDate}
          required
          className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
      >
        {pending ? "Speichere…" : "Hinzufügen"}
      </button>
    </form>
  );
}
