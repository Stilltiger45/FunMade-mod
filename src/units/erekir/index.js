// Erekir: юниты по веткам развития.
//
// Ветки:
//   tanks    — Stell → Locus → Precept → Vanquish → Conquer (танки)
//   mechs    — Merui → Cleroi → Anthicus → Tecta → Collaris (шагоходы)
//   air      — Elude → Avert → Obviate → Quell → Disrupt (боевая авиация)
//   support  — Evoke → Incite → Emanate (строители ядра, не боевые)
//   missiles — не ветка развития, а снаряды: Anthicus / Quell / Disrupt Missile
//              (MissileUnitType, который оружие создаёт вместо пули)

import tanks from "./tanks.js";
import mechs from "./mechs.js";
import air from "./air.js";
import support from "./support.js";
import missiles from "./missiles.js";

export default [...tanks, ...mechs, ...air, ...support, ...missiles];
