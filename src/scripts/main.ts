import { calculate } from "./calculate";
import { tips } from "@/data/tips";

const form = document.getElementById("calculator") as HTMLFormElement;
const $ = (id: string) => document.getElementById(id)!;
const STORAGE_KEY = "karbonly";

function getValues() {
  const data = new FormData(form);
  const values: Record<string, number> = {};
  for (const [key, value] of data.entries()) {
    values[key] = Number(value);
  }
  return values;
}
// console.log(getValues());

export function saveValues() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(getValues()));
  } catch {}
}

export function restoreValues() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    for (const [key, value] of Object.entries(saved)) {
      const element = form.elements.namedItem(key);
      if (
        element instanceof HTMLInputElement ||
        element instanceof HTMLSelectElement
      ) {
        element.value = String(value);
      }
    }
  } catch {}
}

export function update() {
  const result = calculate(getValues());

  $("tonnes").textContent = result.tonnes.toFixed(1);
  $("trees").textContent = String(result.trees);
  $("trees").title = "\u{1F333}".repeat(result.trees);
  $("biggest").textContent = result.biggest;

  const total = result.totalKg;

  $("breakdown").innerHTML = Object.entries(result.breakdown)
    .map(
      ([name, kg]: [string, number]) => `
      <li>
        <div class="flex justify-between text-sm">
          <span class="capitalize text-emerald-100">${name}</span>
          <span class="tabular-nums text-accent">${(kg / 1000).toFixed(2)} t</span>
        </div>
        <div class="mt-1 h-2 rounded-full border border-secondary">
          <div class="h-full rounded-full bg-accent transition-all duration-500"
               style="width: ${(kg / total) * 100}%"></div>
        </div>
      </li>`,
    )
    .join("");
  // console.log(result);

  form
    .querySelectorAll<HTMLInputElement>('input[type="range"]')
    .forEach((input) => {
      const out = form.querySelector<HTMLOutputElement>(
        `output[data-for="${input.name}"]`,
      );
      if (out) {
        out.textContent =
          input.value + (input.dataset.unit ? ` ${input.dataset.unit}` : "");
      }
    });

  $("tip").textContent = tips[result.biggest];
}
