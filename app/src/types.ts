export type PersonId = "e" | "a" | "m";

export type Person = {
  id: PersonId;
  name: string;
  initial: string;
  age: number;
};

export type CategoryId = "household" | "meals" | "family" | "activities";

export type Category = {
  id: CategoryId;
  title: string;
  subtitle: string;
  emptyText: string;
};

// dayIndex: 0 = Monday ... 6 = Sunday
export type PlanEntry = {
  id: string;
  categoryId: CategoryId;
  dayIndex: number;
  title: string;
  subtitle: string;
  icon: string;
  people: PersonId[];
};

// One time range per person per day. null means not working that day.
export type WorkDay = {
  dayIndex: number;
  hours: Partial<Record<PersonId, string | null>>;
};

export type RoutineStep = {
  id: string;
  title: string;
};