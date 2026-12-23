import { test } from "node:test";
import assert from "node:assert/strict";
import {
  region, verdictSaison, bilan, trouverLeg, modeDefaut, rythme, retraits,
  encoder, decoder, moisProchain, dureeFormulaire, fourchette, fusionner,
} from "./planner.ts";
import type { Leg, Plan, Lieu } from "./planner.ts";

test("region is read off the latitude, because Vietnam's climate is", () => {
  assert.equal(region(21.028), "nord");   // Hanoï
  assert.equal(region(20.254), "nord");   // Ninh Binh
  assert.equal(region(17.59), "centre");  // Phong Nha
  assert.equal(region(16.463), "centre"); // Hué
  assert.equal(region(15.88), "centre");  // Hoi An
  assert.equal(region(10.823), "sud");    // Hô Chi Minh-Ville
  assert.equal(region(8.69), "sud");      // Con Dao
});

test("the season verdict comes from the month and the region", () => {
  const saisons = [
    { month: "Octobre", nord: "ideal", centre: "deconseille", sud: "bon", note: "" },
    { month: "Mars", nord: "ideal", centre: "ideal", sud: "ideal", note: "" },
  ];
  assert.equal(verdictSaison(saisons, "Octobre", "centre"), "deconseille");
  assert.equal(verdictSaison(saisons, "Mars", "nord"), "ideal");
  assert.equal(verdictSaison(saisons, "Décembre", "nord"), "");
});

const LEGS: Leg[] = [
  { from: "hanoi", to: "hue", modes: [
    { mode: "train-nuit", hours: 12.6, days: 0, journee: "perdue", nuit: true, note: "", source: "x" },
    { mode: "avion", hours: 1.25, days: 0.5, journee: "perdue", note: "", source: "x" },
  ] },
  { from: "hue", to: "hoi-an", modes: [
    { mode: "route-directe", hours: 2.75, days: 0.5, journee: "perdue", note: "", source: "x" },
  ] },
];

test("a leg is found in either direction", () => {
  assert.equal(trouverLeg(LEGS, "hanoi", "hue")?.to, "hue");
  assert.equal(trouverLeg(LEGS, "hue", "hanoi")?.to, "hue");
  assert.equal(trouverLeg(LEGS, "hanoi", "sapa"), null);
});

test("the default mode is the one costing fewest days", () => {
  assert.equal(modeDefaut(LEGS[0])?.mode, "train-nuit");
});

test("at equal cost in days, a day worth living beats a quicker dull one", () => {
  // The real Hué–Da Nang leg. Both cost a quarter-day; the tunnel is 36 minutes
  // quicker and the coastal train is the finest railway in the country.
  const hueDaNang: Leg = { from: "hue", to: "da-nang", modes: [
    { mode: "route-tunnel", hours: 2, days: 0.25, journee: "perdue", note: "", source: "x" },
    { mode: "train", hours: 2.6, days: 0.25, journee: "vecue", note: "", source: "x" },
  ] };
  assert.equal(modeDefaut(hueDaNang)?.mode, "train");
});

test("hours still break the tie when the days and the journée are equal", () => {
  const leg: Leg = { from: "a", to: "b", modes: [
    { mode: "lent", hours: 5, days: 0.5, journee: "perdue", note: "", source: "x" },
    { mode: "rapide", hours: 2, days: 0.5, journee: "perdue", note: "", source: "x" },
  ] };
  assert.equal(modeDefaut(leg)?.mode, "rapide");
});

test("a night train uses a night and no daytime", () => {
  const plan: Plan = { jours: 10, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 },
    { place: "hue", nuits: 2 },
    { place: "hoi-an", nuits: 3 },
  ] };
  const b = bilan(plan, LEGS);
  // 8 nights in beds + 1 aboard the train = 9, and a 10-day trip holds 9.
  assert.equal(b.nuitsPlacees, 9);
  assert.equal(b.nuitsDisponibles, 9);
  assert.equal(b.reste, 0);
  // Only Hué → Hoi An is endured awake; the sleeper's hours are slept through.
  // 12.6 − 8 of train, plus 2.75 of road, rounded to the tenth the page prints.
  assert.equal(rythme(plan, LEGS).heuresSubies, 7.4);
});

test("an itinerary that does not fit reports a negative remainder", () => {
  const plan: Plan = { jours: 7, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 },
    { place: "hue", nuits: 2 },
    { place: "hoi-an", nuits: 3 },
  ] };
  assert.equal(bilan(plan, LEGS).reste, -3);
});


const LEGS_15: Leg[] = [
  ...LEGS,
  { from: "hanoi", to: "ninh-binh", modes: [{ mode: "route", hours: 1.6, days: 0.25, journee: "perdue", note: "", source: "x" }] },
  { from: "ninh-binh", to: "lan-ha", modes: [{ mode: "navette", hours: 4.75, days: 0.75, journee: "perdue", note: "", source: "x" }] },
  { from: "lan-ha", to: "hue", modes: [{ mode: "avion", hours: 1.5, days: 0.5, journee: "perdue", note: "", source: "x" }] },
  { from: "hoi-an", to: "hcmc", modes: [{ mode: "avion", hours: 1.33, days: 0.5, journee: "perdue", note: "", source: "x" }] },
  { from: "hcmc", to: "can-tho", modes: [{ mode: "route", hours: 2.75, days: 0.5, journee: "perdue", note: "", source: "x" }] },
];

test("a packed itinerary is reported as strained", () => {
  const charge: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 1 },
    { place: "lan-ha", nuits: 1 }, { place: "hue", nuits: 2 },
    { place: "hoi-an", nuits: 3 }, { place: "hcmc", nuits: 2 },
    { place: "can-tho", nuits: 2 },
  ] };
  const r = rythme(charge, LEGS_15);
  assert.equal(r.etapes, 7);
  assert.equal(r.changements, 6);
  assert.equal(r.tendu, true);
});

test("a restful itinerary of the same length is not", () => {
  const reposant: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 2 },
    { place: "lan-ha", nuits: 1 }, { place: "hoi-an", nuits: 5 },
    { place: "hcmc", nuits: 3 },
  ] };
  const r = rythme(reposant, LEGS_15);
  assert.equal(r.etapes, 5);
  assert.equal(r.changements, 4);
  assert.equal(r.tendu, false);
});

test("a day on the Hai Van pass is not counted against the traveller", () => {
  const plan: Plan = { jours: 6, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hue", nuits: 2 }, { place: "hoi-an", nuits: 3 },
  ] };
  const col: Leg[] = [{ from: "hue", to: "hoi-an", modes: [
    { mode: "route-col", hours: 6, days: 1, journee: "vecue", note: "", source: "x" },
  ] }];
  const tunnel: Leg[] = [{ from: "hue", to: "hoi-an", modes: [
    { mode: "route-tunnel", hours: 6, days: 1, journee: "perdue", note: "", source: "x" },
  ] }];

  // Six hours in a vehicle either way, and the traveller is told so either way.
  assert.equal(rythme(plan, col).heuresTransport, 6);
  assert.equal(rythme(plan, tunnel).heuresTransport, 6);

  // But only the motorway is held against them.
  assert.equal(rythme(plan, col).heuresSubies, 0);
  assert.equal(rythme(plan, tunnel).heuresSubies, 6);

  // Nights per stop are the same in both, so this must not move.
  assert.equal(rythme(plan, col).joursLibres, 3);
});

test("a leg we have no data for is named, never silently free", () => {
  const legs: Leg[] = [
    { from: "hanoi", to: "ninh-binh", modes: [
      { mode: "route", hours: 1.6, days: 0.25, journee: "perdue", note: "", source: "x" },
    ] },
  ];
  const plan: Plan = { jours: 10, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 },
    { place: "ninh-binh", nuits: 2 },
    { place: "hue", nuits: 4 },
  ] };
  const b = bilan(plan, legs);
  // Ninh Binh → Hué is 700 km and we hold nothing on it. It must be reported.
  assert.deepEqual(b.inconnus, ["ninh-binh → hue"]);
  // And it must not have been quietly counted as travelled either: only the
  // known leg's hours may appear.
  assert.equal(rythme(plan, legs).heuresSubies, 1.6);
});

test("a plan whose every leg is known reports no unknowns", () => {
  const legs: Leg[] = [
    { from: "hanoi", to: "ninh-binh", modes: [
      { mode: "route", hours: 1.6, days: 0.25, journee: "perdue", note: "", source: "x" },
    ] },
  ];
  const plan: Plan = { jours: 6, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 2 },
  ] };
  assert.deepEqual(bilan(plan, legs).inconnus, []);
});

test("free days are the ones that do not involve a suitcase", () => {
  const legs: Leg[] = [];
  // Three nights somewhere buys two whole days there; one night buys none.
  const plan: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 1 },
    { place: "hoi-an", nuits: 5 },
  ] };
  assert.equal(rythme(plan, legs).joursLibres, 2 + 0 + 4);
});


/* `map` carries the spelling a traveller meets on a ticket or a booking site,
   which is also what goes to a partner's search box. Hence Saigon beside
   Hô Chi Minh-Ville. */
const LIEUX: Lieu[] = [
  { id: "hanoi", lon: 105.854, fr: "Hanoï", map: "Hanoi", lat: 21.028, nuits: { min: 2, ideal: 3 } },
  { id: "ninh-binh", lon: 105.974, fr: "Ninh Binh", map: "Ninh Binh", lat: 20.254, nuits: { min: 1, ideal: 2 } },
  { id: "hue", lon: 107.595, fr: "Hué", map: "Hue", lat: 16.463, nuits: { min: 1, ideal: 2 } },
  { id: "hoi-an", lon: 108.335, fr: "Hoi An", map: "Hoi An", lat: 15.88, nuits: { min: 2, ideal: 4 } },
  { id: "hcmc", lon: 106.63, fr: "Hô Chi Minh-Ville", map: "Saigon", lat: 10.823, nuits: { min: 1, ideal: 2 } },
];

test("the tool names what to drop, by region, and never decides alone", () => {
  const plan: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 2 },
    { place: "hue", nuits: 2 }, { place: "hoi-an", nuits: 5 },
    { place: "hcmc", nuits: 3 },
  ] };
  const r = retraits(plan, LIEUX, 4);

  // The Centre frees 7 nights, the South 3, the North 5 — all offered.
  const centre = r.find((x) => x.libelle.includes("Centre"));
  assert.ok(centre, "the Centre must be offered");
  assert.equal(centre?.nuits, 7);
  assert.deepEqual(centre?.places, ["hue", "hoi-an"]);

  // Sorted by how well each fits the shortfall: smallest sufficient first.
  assert.equal(r[0].nuits, 5);
});

test("nothing is proposed when nothing is missing", () => {
  const plan: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 },
  ] };
  assert.deepEqual(retraits(plan, LIEUX, 0), []);
});


test("a plan survives a round trip through the URL", () => {
  const plan: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "hoi-an", nuits: 5 },
  ] };
  assert.deepEqual(decoder(encoder(plan)), plan);
});

test("the encoding is short and legible", () => {
  assert.equal(
    encoder({ jours: 15, mois: "Mars", voyageurs: 2, etapes: [{ place: "hanoi", nuits: 3 }] }),
    "15/Mars/2/hanoi-3",
  );
});

test("junk decodes to null rather than to a wrong plan", () => {
  assert.equal(decoder(""), null);
  assert.equal(decoder("15/Mars"), null);
  assert.equal(decoder("quinze/Mars/2/hanoi-3"), null);
  assert.equal(decoder("15/Mars/2/hanoi-zero"), null);
  assert.equal(decoder("99999999/Mars/2/hanoi-3"), null);
  assert.equal(decoder("15/Mars/99/hanoi-3"), null);
  assert.equal(decoder("15/Mars/2/hanoi-999"), null);
});

test("hours slept in a berth are not held against the traveller", () => {
  const plan: Plan = { jours: 6, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 2 }, { place: "hue", nuits: 3 },
  ] };
  const nuit: Leg[] = [{ from: "hanoi", to: "hue", modes: [
    { mode: "train-nuit", hours: 12.6, days: 0, journee: "perdue", nuit: true, note: "", source: "x" },
  ] }];
  const jour: Leg[] = [{ from: "hanoi", to: "hue", modes: [
    { mode: "route", hours: 12.6, days: 1, journee: "perdue", note: "", source: "x" },
  ] }];
  // Both are twelve and a half hours in transit, and both say so.
  assert.equal(rythme(plan, nuit).heuresTransport, 12.6);
  assert.equal(rythme(plan, jour).heuresTransport, 12.6);
  // Only the one spent awake counts against them.
  assert.equal(rythme(plan, nuit).heuresSubies, 4.6);
  assert.equal(rythme(plan, jour).heuresSubies, 12.6);
});

test("when no single region covers the shortfall, the biggest is offered first", () => {
  const plan: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 2 },
    { place: "hue", nuits: 2 }, { place: "hoi-an", nuits: 5 },
    { place: "hcmc", nuits: 3 },
  ] };
  // nord 5, centre 7, sud 3 — none of them frees ten nights on its own.
  const r = retraits(plan, LIEUX, 10);
  assert.deepEqual(r.map((x) => x.nuits), [7, 5, 3]);
});

test("when every region covers it, the cheapest sacrifice is offered first", () => {
  const plan: Plan = { jours: 15, mois: "Mars", voyageurs: 2, etapes: [
    { place: "hanoi", nuits: 3 }, { place: "ninh-binh", nuits: 2 },
    { place: "hue", nuits: 2 }, { place: "hoi-an", nuits: 5 },
    { place: "hcmc", nuits: 3 },
  ] };
  // One night missing: all three would do, so the smallest leads.
  const r = retraits(plan, LIEUX, 1);
  assert.deepEqual(r.map((x) => x.nuits), [3, 5, 7]);
});

import { saisie } from "./planner.ts";

test("a half-typed number is left alone instead of being clamped", () => {
  // The bug: onChange clamped on every keystroke, so pressing "1" on the way
  // to "15" rewrote the field to the minimum, 5. The caret then sat after a 5
  // the traveller never typed, and 15 became unreachable from the keyboard.
  assert.equal(saisie("1", 5, 30), null);
  assert.equal(saisie("2", 5, 30), null);
  assert.equal(saisie("", 5, 30), null);

  // Once it is a number in range, it commits.
  assert.equal(saisie("15", 5, 30), 15);
  assert.equal(saisie("20", 5, 30), 20);
  assert.equal(saisie("5", 5, 30), 5);
  assert.equal(saisie("30", 5, 30), 30);
});

test("the field still refuses what the native min and max cannot", () => {
  assert.equal(saisie("31", 5, 30), null);
  assert.equal(saisie("99999999", 5, 30), null);
  assert.equal(saisie("abc", 5, 30), null);
  assert.equal(saisie("-4", 5, 30), null);
  assert.equal(saisie("1.5", 5, 30), null);
  // Number("1e3") is 1000; the regex is what keeps it out.
  assert.equal(saisie("1e3", 5, 30), null);
  assert.equal(saisie("007", 5, 30), 7);
});

test("the travellers field has its own bounds", () => {
  assert.equal(saisie("1", 1, 12), 1);
  assert.equal(saisie("", 1, 12), null);
  assert.equal(saisie("13", 1, 12), null);
});

test("decoder rejette un lieu inconnu quand la liste est fournie", () => {
  const connus = new Set(["hanoi", "hue"]);
  assert.equal(decoder("10/Mars/2/hanoi-2,dalat-3", connus), null);
  assert.ok(decoder("10/Mars/2/hanoi-2,hue-3", connus));
  /* Sans la liste, le comportement d'avant : la syntaxe seule décide. */
  assert.ok(decoder("10/Mars/2/hanoi-2,dalat-3"));
});

test("a departure month becomes its next occurrence", () => {
  const noel = new Date(2026, 11, 23);
  assert.equal(moisProchain("Mars", noel), "2027-03");
  assert.equal(moisProchain("Décembre", noel), "2027-12");
  assert.equal(moisProchain("Décembre", new Date(2026, 5, 1)), "2026-12");
  assert.equal(moisProchain("Brumaire", noel), "");
});

test("the plan's length lands on the nearest option of the form", () => {
  assert.equal(dureeFormulaire(5), "7");
  assert.equal(dureeFormulaire(14), "15");
  assert.equal(dureeFormulaire(30), "18");
});

test("the estimate is the published daily range times the days", () => {
  assert.deepEqual(fourchette("85 – 120 €", 14), [1190, 1680]);
  assert.equal(fourchette("sur devis", 14), null);
});

test("carrying the plan into the form never erases what was typed", () => {
  assert.equal(fusionner("", "", "PLAN A\n"), "PLAN A\n");
  assert.equal(fusionner("PLAN A\nUn train de nuit", "PLAN A\n", "PLAN B\n"), "PLAN B\nUn train de nuit");
  assert.equal(fusionner("Deux enfants", "", "PLAN A\n"), "PLAN A\n\nDeux enfants");
});
