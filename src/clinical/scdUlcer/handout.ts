/**
 * Sickle cell leg ulcer — the patient-facing pieces: the week's shopping list
 * from the meal plan, the cheaper swaps, and the one-page handout (protocol
 * sections 9–12). Plain words at a reading age of about 11. English only: a
 * translation must be checked by a fluent speaker before use.
 */
import type { MealPlan } from '../nutrition/planner';
import type { FluidTarget, NutritionTargets } from './rules';

/** Everything to buy for the week, heaviest first (raw / as-purchased grams). */
export function shoppingList(plan: MealPlan | null | undefined): { name: string; grams: number }[] {
  if (!plan) return [];
  const sum = new Map<string, number>();
  const add = (name: string, g: number) => { if (name && g > 0) sum.set(name, (sum.get(name) || 0) + g); };
  for (const d of plan.days) for (const it of d.items) {
    if (it.ingredients?.length) it.ingredients.forEach(x => add(x.name, x.rawG));
    else add(it.name, it.rawG || it.servedG);
  }
  return [...sum.entries()].map(([name, grams]) => ({ name, grams: Math.round(grams) })).sort((a, b) => b.grams - a.grams);
}

export const CHEAPER_SWAPS = [
  'Beans, moi moi or akara instead of meat on some days',
  'Eggs — one of the cheapest good proteins',
  'Soya (soya beans, soya milk) or groundnut paste in pap',
  'Crayfish and small dried fish added to soups and stews',
  'Seasonal fruit (orange, pawpaw, mango, guava) instead of juice or soft drinks',
];

export const WEEKLY_GOALS = [
  'A protein food (egg, fish, beans, chicken, milk) at every meal',
  'Drink your cups of water through the day, every day — tick them on the chart',
  'Leg up when sitting, and walk a little each day',
];

export const DANGER_SIGNS = [
  'Fever, shivering, or feeling very unwell',
  'Redness or swelling spreading up the leg, or the wound suddenly much more painful',
  'Toes cold, pale, blue or numb (take the bandage off first)',
  'Chest pain or difficulty breathing',
  'Weakness of an arm or leg, face drooping, or trouble speaking',
  'Cannot keep fluids down, passing very little urine, fainting or confusion',
  'A painful erection that lasts more than 2 hours',
];

export const AFTER_HEALING = [
  'Wear your compression stockings every day if the clinic says your circulation allows it',
  'Check both ankles every day; use moisturiser',
  'Wear closed, well-fitting shoes and socks; use insect repellent',
  'No scarification, no scratching, and no blood tests or drips in the legs',
  'Ankle exercises, walking, and legs up when resting; avoid standing for long',
  'Keep your haematology visits and your food and water plan',
  'Any new break, dark patch or pain near the scar: contact the clinic within days',
];

export interface HandoutInput {
  patientName: string;
  nutrition: NutritionTargets | null;
  fluid: FluidTarget | null;
  fluidWithheld?: string | null;
  dressing?: string | null;
  dressingFrequency?: string | null;
  compression?: string | null;
}

/** The handout as plain lines, so the page can print it and the test can read it. */
export function handoutSections(h: HandoutInput): { title: string; lines: string[] }[] {
  const food = h.nutrition?.kcal
    ? [h.nutrition.protein
        ? `Eat about ${h.nutrition.kcal.plan} kcal and ${h.nutrition.protein.plan} g of protein a day — your meal plan shows how.`
        : 'Eat three good meals and one or two snacks a day — your nurse or dietitian will set your protein.',
      ...WEEKLY_GOALS.slice(0, 1)]
    : ['Eat three good meals and one or two snacks a day, with a protein food at each.'];
  const water = h.fluid
    ? [`Drink ${h.fluid.cups250} cups of 250 mL (about ${h.fluid.start} litres) a day, spread from morning to evening.`,
       'Mostly water. Milk, pap and soup count. Drink more on hot days, with fever, vomiting or diarrhoea.',
       'Do not judge by the colour of your urine. Do not drink a lot very fast.']
    : [h.fluidWithheld ? 'Your doctor will tell you how much to drink each day.' : 'Drink water through the day.'];
  return [
    { title: 'Every day', lines: ['Keep the dressing clean and dry. Wash your hands before touching it.', 'Leg up when sitting. Walk a little. Move your ankles often.', 'Protect your legs from knocks, bites and scratching.'] },
    { title: 'Food this week', lines: food },
    { title: 'Water this week', lines: water },
    { title: 'Your dressing', lines: [
      h.dressing ? `Dressing: ${h.dressing}.` : 'Your nurse will show you the dressing.',
      h.dressingFrequency ? `Change it: ${h.dressingFrequency.toLowerCase()}.` : 'Change it when the clinic tells you.',
      h.compression && h.compression !== 'None' ? 'You have a compression bandage. Take it off and call the clinic if your toes go cold, blue, numb or very painful.' : 'Do not wrap the leg tightly.',
    ] },
    { title: 'Go to hospital the same day if', lines: DANGER_SIGNS },
    { title: 'Clinic', lines: ['Phone: ______________________', 'Next visit: ______________________'] },
  ];
}
