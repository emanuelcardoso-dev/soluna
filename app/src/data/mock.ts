import type {
  Category,
  Person,
  PlanEntry,
  RoutineStep,
  WorkDay,
} from "../types";

export const people: Person[] = [
  { id: "e", name: "Emanuel", initial: "Em", age: 30 },
  { id: "a", name: "Alejandra", initial: "Al", age: 30 },
  { id: "m", name: "Amari", initial: "Am", age: 2 },
];

export const categories: Category[] = [
  { id: "household", title: "Household", subtitle: "Cleaning, laundry & chores", emptyText: "No tasks" },
  { id: "meals", title: "Meals", subtitle: "Cooking & early dinners", emptyText: "No meals" },
  { id: "family", title: "Family", subtitle: "Appointments & needs", emptyText: "No items" },
  { id: "activities", title: "Activities", subtitle: "Outings, events & play", emptyText: "No activities" },
];

export const entries: PlanEntry[] = [
  // Household
  { id: "h1", categoryId: "household", dayIndex: 0, title: "Laundry", subtitle: "Wash & fold", icon: "washer", people: ["e"] },
  { id: "h2", categoryId: "household", dayIndex: 1, title: "Cleaning", subtitle: "Kitchen & living room", icon: "sparkle", people: ["a"] },
  { id: "h3", categoryId: "household", dayIndex: 3, title: "Laundry", subtitle: "Towels & bedding", icon: "basket", people: ["a"] },
  { id: "h4", categoryId: "household", dayIndex: 5, title: "Laundry", subtitle: "Towels & bedding", icon: "washer", people: ["e"] },
  { id: "h5", categoryId: "household", dayIndex: 6, title: "Prepare week", subtitle: "Plan & daycare bag", icon: "clipboard", people: ["e", "a"] },

  // Meals
  { id: "m1", categoryId: "meals", dayIndex: 0, title: "Pasta", subtitle: "Emanuel cooks · 17:30", icon: "meals", people: ["e"] },
  { id: "m2", categoryId: "meals", dayIndex: 1, title: "Pasta", subtitle: "Alejandra cooks · 17:30", icon: "meals", people: ["a"] },
  { id: "m3", categoryId: "meals", dayIndex: 2, title: "Tacos", subtitle: "Alejandra cooks", icon: "meals", people: ["a"] },
  { id: "m4", categoryId: "meals", dayIndex: 3, title: "Soup", subtitle: "Emanuel cooks · 17:30", icon: "meals", people: ["e"] },
  { id: "m5", categoryId: "meals", dayIndex: 4, title: "Pasta", subtitle: "Alejandra cooks", icon: "meals", people: ["a"] },
  { id: "m6", categoryId: "meals", dayIndex: 5, title: "Family dinner", subtitle: "Emanuel cooks", icon: "meals", people: ["e"] },
  { id: "m7", categoryId: "meals", dayIndex: 6, title: "Family dinner", subtitle: "Everyone", icon: "meals", people: ["e", "a", "m"] },

  // Family
  { id: "f1", categoryId: "family", dayIndex: 0, title: "Pediatric check-up", subtitle: "10:00 – 11:00", icon: "stetho", people: ["e", "m"] },
  { id: "f2", categoryId: "family", dayIndex: 1, title: "Buy clothes", subtitle: "For Amari", icon: "shirt", people: ["a", "m"] },
  { id: "f3", categoryId: "family", dayIndex: 3, title: "Shopping", subtitle: "Diapers & snacks", icon: "bag", people: ["e"] },

  // Activities
  { id: "a1", categoryId: "activities", dayIndex: 0, title: "Baby swim", subtitle: "16:00 – 16:45", icon: "swim", people: ["e", "m"] },
  { id: "a2", categoryId: "activities", dayIndex: 1, title: "Playground", subtitle: "15:45 – 16:30", icon: "ball", people: ["a", "m"] },
  { id: "a3", categoryId: "activities", dayIndex: 2, title: "Family movie", subtitle: "16:30 – 17:45", icon: "film", people: ["e", "a", "m"] },
  { id: "a4", categoryId: "activities", dayIndex: 4, title: "Birthday party", subtitle: "15:30 – 17:00", icon: "party", people: ["a", "m"] },
  { id: "a5", categoryId: "activities", dayIndex: 5, title: "Birthday party", subtitle: "14:00 – 16:00", icon: "party", people: ["e", "m"] },
  { id: "a6", categoryId: "activities", dayIndex: 6, title: "Family time", subtitle: "All day", icon: "heart", people: ["e", "a", "m"] },
];

// Family schedules: Emanuel works, Alejandra works, Amari at daycare
export const workDays: WorkDay[] = [
  { dayIndex: 0, hours: { e: "8–16", a: "9–17", m: "12–15:30" } },
  { dayIndex: 1, hours: { e: "8–16", a: "9–17", m: "8:30–15:30" } },
  { dayIndex: 2, hours: { e: "8–16", a: "9–17", m: null } },
  { dayIndex: 3, hours: { e: "8–16", a: "9–17", m: "8:30–15:30" } },
  { dayIndex: 4, hours: { e: null, a: "9–17", m: "8:30–15:30" } },
  { dayIndex: 5, hours: { e: null, a: null, m: null } },
  { dayIndex: 6, hours: { e: null, a: null, m: null } },
];

export const routine: RoutineStep[] = [
  { id: "dressed", title: "Get dressed" },
  { id: "breakfast", title: "Breakfast" },
  { id: "teeth", title: "Brush teeth" },
  { id: "bag", title: "Pack daycare bag" },
  { id: "bedtime", title: "Story & bedtime" },
];