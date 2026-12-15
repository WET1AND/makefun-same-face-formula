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
  "CHARACTER LOCK (paste verbatim every time): Mara Voss, 34, oval face, green eyes, copper bob with blunt fringe, small mole on left cheek, gold hoop earrings.",
  "FORMULA: portrait of [CHARACTER LOCK], wearing {OUTFIT}, {SCENE}, {ACTION}, soft window light from camera-left, warm ivory-and-olive palette, 85mm lens, shallow depth of field, photorealistic, same face, same hairstyle, consistent identity --no face change, age change, extra mole, new hairstyle, harsh flash, neon colors.",
  "EXAMPLES: 1) Mara Voss in a linen shirt, Lisbon cafe, laughing over espresso. 2) Mara Voss in a yellow raincoat, Kyoto station at dusk, holding a paper map. 3) Mara Voss in an emerald evening dress, rooftop dinner, city lights behind her.",
  "CHECK before accepting: mole still on left cheek? fringe length unchanged? eye color green? hoops present? light still from camera-left? palette still ivory/olive? Reject and re-roll if jaw, age, or hair color drifts.",
].join("\n");

if (entry.length > CAP) {
  throw new Error(`entry too long: ${entry.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`${entry.length}/${CAP}`, entry.split("\n")[0]);
