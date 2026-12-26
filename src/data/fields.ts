export type Field =
  | {
      key: string;
      label: string;
      type: "range";
      min: number;
      max: number;
      step: number;
      default: number;
      unit?: string;
    }
  | {
      key: string;
      label: string;
      type: "select";
      options: { label: string; value: number }[];
      default: number;
    };

export const fields: Record<string, Field[]> = {
  Home: [
    {
      key: "kwh",
      label: "Electricity per month",
      type: "range",
      min: 0,
      max: 600,
      step: 10,
      default: 150,
      unit: "units",
    },
    {
      key: "lpg",
      label: "LPG cylinders per year",
      type: "range",
      min: 0,
      max: 24,
      step: 1,
      default: 8,
    },
    {
      key: "people",
      label: "People at home",
      type: "range",
      min: 1,
      max: 10,
      step: 1,
      default: 4,
    },
  ],
  Travel: [
    {
      key: "bike",
      label: "Two-wheeler per week",
      type: "range",
      min: 0,
      max: 400,
      step: 5,
      default: 30,
      unit: "km",
    },
    {
      key: "car",
      label: "Car per week",
      type: "range",
      min: 0,
      max: 500,
      step: 5,
      default: 20,
      unit: "km",
    },
    {
      key: "bus",
      label: "Bus or auto per week",
      type: "range",
      min: 0,
      max: 400,
      step: 5,
      default: 40,
      unit: "km",
    },
    {
      key: "train",
      label: "Train per year",
      type: "range",
      min: 0,
      max: 20000,
      step: 100,
      default: 1500,
      unit: "km",
    },
    {
      key: "flights",
      label: "One-way domestic flights per year",
      type: "range",
      min: 0,
      max: 20,
      step: 1,
      default: 0,
    },
  ],
  Food: [
    {
      key: "diet",
      label: "Diet",
      type: "select",
      default: 800,
      options: [
        { label: "Vegan", value: 600 },
        { label: "Vegetarian", value: 800 },
        { label: "Eggs and some meat", value: 1100 },
        { label: "Meat most days", value: 1700 },
      ],
    },
  ],
  Shopping: [
    {
      key: "clothes",
      label: "New clothes per month",
      type: "range",
      min: 0,
      max: 20,
      step: 1,
      default: 2,
      unit: "items",
    },
  ],
};

export const defaults = Object.fromEntries(
  Object.values(fields).flat().map((f) => [f.key, f.default])
);