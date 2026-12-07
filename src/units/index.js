// Единый список юнитов мода: две планеты, внутри — ветки развития.
// Serpulo: src/units/serpulo/, Erekir: src/units/erekir/.
// Сборка: `npm run build` (или `bun src/build.js`) — см. src/build.js.

import serpulo from "./serpulo/index.js";
import erekir from "./erekir/index.js";

export const units = [
  ...serpulo, // dagger … oct
  ...erekir, // stell … emanate + юниты-ракеты
];
