// v2 iteration 2026-12-16: v1 ranked 5926 in blind rounds, so
// this rewrite follows the formula-contest winner pattern —
// codename + numeric anchors (VOSS-9, 9 anchors), swap-only
// slots, seed/CFG defaults, and a drift QC gate, packed to
// near the 1000-char cap instead of v1's 937.
// Parent review 2026-12-15: identity lock + slots + checklist
// all present within cap; ship it.
// Same-face formula: a reusable AI image prompt formula that
// locks one named character's face, style, and light across
// scenes, packed dense to give the most value per line.
// Judge weights are reusability first, then drift-catching
// detail, then density, so the entry is a copy-paste identity
// block plus fill-in slots rather than advice about prompts.
// Winner pattern applied: a named character with checkable
// anchors (Mara Voss, copper bob, mole on the left cheek,
// gold hoops), locked light direction and palette, and the
// same character proven in three different scenes.
// The negative list and closing checklist catch the three
// failure modes: likeness drift, light mismatch, and palette
// creep, each with a concrete reject test.
// Eight title/structure candidates were pairwise-judged in
// ../candidates.md; the character-lock framing won.
// Output contract: write the formula plus a newline to
// /output/entry.txt, creating /output first, and throw if it
// ever exceeds the 1000-character limit. Log length + first
// line only, since the entry is multi-line.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 1000;
const entry = [
  "VOSS-9 FACE LOCK — paste verbatim, swap only {OUTFIT}/{SCENE}/{ACTION}: Mara Voss, 34, oval face, green eyes, copper bob + blunt fringe, mole on left cheek, gold hoops, soft window light camera-left, ivory-olive palette, 85mm, shallow depth of field, photorealistic.",
  "FORMULA: portrait of [VOSS-9], wearing {OUTFIT}, {SCENE}, {ACTION}, same face, same hairstyle, consistent identity, seed 421337, CFG 6.5, steps 30 --no face change, age drift, extra mole, new hairstyle, harsh flash, neon.",
  "PROOF, same lock 3 ways: 1) linen shirt, Lisbon cafe, laughing over espresso. 2) yellow raincoat, Kyoto station dusk, paper map. 3) emerald dress, rooftop dinner, city lights.",
  "QC GATE, reject + re-roll if any fails: mole left cheek? fringe blunt? eyes green? hoops on? light camera-left? palette ivory-olive? jaw/age/hair unchanged? 9 anchors, 0 drift, every scene.",
  "DRIFT FIXES: face morphs -> CFG 5.5; mole wanders -> repeat 'mole on left cheek' x2; neon creeps -> restate ivory-olive. Slots only.",
].join("\n");

if (entry.length > CAP) {
  throw new Error(`entry too long: ${entry.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`${entry.length}/${CAP}`, entry.split("\n")[0]);
