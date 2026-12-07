import { mkdirSync, writeFileSync } from "node:fs";

const recipe: string[] = [
  "AYAM WOKU BELANGA, Manado's fiery herb chicken (serves 4, 75 min)",
  "Juicy meat, tangy golden heat, a rush of lemon basil as the lid lifts.",
  "",
  "800g bone-in thighs/drumsticks",
  "2 tbsp lime juice, 2 tsp salt",
  "Paste: 8 shallots, 4 garlic cloves, 5 long red + 8 bird's-eye chillies, 3cm each turmeric & ginger, 4 toasted candlenuts",
  "2 bruised lemongrass stalks, 5 torn kaffir lime leaves, 1 sliced turmeric leaf, 1 knotted pandan leaf",
  "3 tbsp coconut oil, 250ml water",
  "2 tomatoes (wedged), 3 spring onions (cut 3cm), 40g kemangi (lemon basil)",
  "",
  "1. Rub chicken with lime, 1 tsp salt; rest 15 min.",
  "2. Pound paste coarse (or blend with oil).",
  "3. Wide pot, medium: stir-fry paste, lemongrass and all 3 leaves in oil 7 min till oil turns orange.",
  "4. Drain chicken, add; turn 5 min till opaque.",
  "5. Add water, 1 tsp salt; boil, cover, simmer low 20 min.",
  "6. Uncover; medium, 10 min, till sauce is glossy and meat shrinks up the bone.",
  "7. Add tomato, spring onion; 2 min. Off heat, fold in kemangi; cover 1 min. Serve with rice.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe.join("\n"), "utf8");
