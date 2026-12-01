import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const pitch =
  // Gate: /output/entry.txt must be 1-600 UTF-8 characters, no trailing newline.
  "One kilo of pizza that actually earns the word high-protein. Start with a dough of 500g bread flour and 200g fat-free Greek yogurt, kneaded in five minutes — no yeast wait, no mixer. Spread 150g tomato passata, then 250g low-fat mozzarella and 150g shredded chicken breast, with oregano and chilli flakes. That is roughly 150g of protein across the whole kilo, about 37g a quarter. It bakes in a home oven at 220°C for 15 minutes and comes out with a crisp, chewy base, bubbling cheese and juicy chicken in every slice — a full kilo you can share, without the protein shake on the side.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pitch, "utf8");
