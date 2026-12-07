// Serpulo: юниты по веткам развития.
//
// Ветки (порядок совпадает с ванильным UnitTypes.java):
//   mechs   — Dagger → Mace → Fortress → Scepter → Reign (наземные мехи)
//   legs    — Atrax → Spiroct → Arkyid → Toxopid (паукообразные)
//   crawler — Crawler (отдельная линия: юнит-смертник)
//   air     — Flare → Horizon → Zenith → Antumbra → Eclipse (боевая авиация)
//   support — Mono → Poly → Mega → Quad → Oct (добыча, стройка, поддержка)

import mechs from "./mechs.js";
import legs from "./legs.js";
import crawler from "./crawler.js";
import air from "./air.js";
import support from "./support.js";

export default [...mechs, ...legs, ...crawler, ...air, ...support];
