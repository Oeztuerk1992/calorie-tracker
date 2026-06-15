export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface Meal {
  id: string;
  user_id: string;
  name: string;
  calories: number;
  portion: string;
  meal_type: MealType;
  eaten_on: string;
  created_at: string;
}

export interface MealInput {
  name: string;
  calories: number;
  portion: string;
  meal_type: MealType;
  eaten_on: string;
}

export const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: "Frühstück",
  lunch: "Mittagessen",
  dinner: "Abendessen",
  snack: "Snack",
};
