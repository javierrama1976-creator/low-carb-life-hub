export interface SwapItem {
  id: string;
  craving: string;
  icon: string;
  tradCarbs: number;
  tradSugar: number;
  alternative: string;
  altCarbs: number;
  altSugar: number;
  time: string;
  ingredients: string[];
  steps: string[];
  benefit: string;
}

export interface Meal {
  name: string;
  desc: string;
  tags: string[];
}

export interface DayPlan {
  day: string;
  desayuno: Meal;
  almuerzo: Meal;
  merienda: Meal;
  cena: Meal;
}

export type WeeklyPlan = DayPlan[];
