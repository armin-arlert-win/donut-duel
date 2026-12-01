import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Pillowy donuts — crisp outside, soft inside.
Dough (~40 @ 45 g): 1000 g high-protein flour, 420 ml warm milk, 3 eggs, 120 g sugar, 100 g butter, 15 g salt, 11 g yeast, 1 tsp vanilla.
1. Mix flour, yeast, sugar, salt; add milk, eggs, vanilla.
2. Rest 20 min — flour relaxes.
3. Knead 10–12 min to windowpane; add butter, knead 5 min.
4. Rise 60–90 min ~28°C till doubled.
5. Roll 1.5 cm, cut 8 cm rings, proof 30–45 min. Poke: slow=ready, fast=early, none=over.
6. Fry 170–175°C, 60–90 sec/side till golden, few at a time; drain on rack.
Toppings: glaze — 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla, dip warm. Choc — 100 g dark chocolate + 60 ml hot cream, dip, sprinkles; or 100 g sugar + 2 tsp cinnamon, roll warm.
Tips: 1) Oil 170–175°C, thermometer: cooler=greasy, hotter=burnt outside, raw inside. 2) Don't over-proof: dent that stays=too far; donuts collapse, soak oil. 3) Wire rack, not towels: trapped steam=soggy; glaze warm so it sticks.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
