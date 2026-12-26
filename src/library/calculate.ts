import { factors } from "../data/factors";

export type Inputs = Record<string, number>;
export type Category = "home" | "travel" | "food" | "clothes";

export function calculate(value: Inputs) {
  const home =
    value.kwh * 12 * factors.electricity +
    (value.lpg * factors.lpgCylinder) / value.people;
  const travel =
    52 *
    (value.bike * factors.bike +
      value.car * factors.car +
      value.bus * factors.bus +
      value.train * factors.train +
      value.flights * factors.flight);
  const food = value.diet;
  const clothes = value.clothes * factors.clothesItem * 12;
  const breakdown = { home, travel, food, clothes };
  const totalKg = home + travel + food + clothes;
  const biggest = (Object.entries(breakdown) as [Category, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0][0];

  return {
    breakdown,
    totalKg,
    tonnes: totalKg / 1000,
    trees: Math.round(totalKg / factors.treeAbsorbs),
    biggest,
  };
}

// console.log(
//   calculate({
//     bike: 30,
//     bus: 40,
//     car: 20,
//     clothes: 2,
//     diet: 800,
//     flights: 0,
//     kwh: 150,
//     lpg: 8,
//     people: 4,
//     train: 1500,
//   }),
// );
