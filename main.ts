const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// Frames protein-packed pizza as meal prep that feels like a cheat meal.
const text = 'THE 1 KG HIGH-PROTEIN PIZZA: 300 g chicken breast (93 g protein), 200 g cottage cheese blended into the sauce (22 g), 150 g mozzarella (33 g), 2 eggs in a cauliflower-oat base (12 g), plus Greek yogurt drizzle (10 g) = about 170 g protein in one kilo of pizza. The base bakes crisp at 220C in 18 minutes, the chicken stays juicy under the cheese, and a quarter of the pie beats most protein shakes on both macros and morale. It is meal prep that eats like a cheat meal - bake it once, lift all week.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
