// Единый список юнитов мода: Serpulo + Erekir, в ванильном порядке.
// Сборка: `npm run build` (или `bun src/build.js`) — см. src/build.js.

import ground from "./ground.js";
import legs from "./legs.js";
import air from "./air.js";
import support from "./support.js";
import erekirTanks from "./erekir-tanks.js";
import erekirMechs from "./erekir-mechs.js";
import erekirAir from "./erekir-air.js";
import erekirMissiles from "./erekir-missiles.js";

export const units = [
  // Serpulo
  ...ground.slice(0, 5), // dagger, mace, fortress, scepter, reign
  ...legs, // atrax, spiroct, arkyid, toxopid
  ...ground.slice(5), // crawler (в ваниле идёт после Reign)
  ...air, // flare, horizon, zenith, antumbra, eclipse
  ...support, // mono, poly, mega, quad, oct

  // Erekir
  ...erekirTanks, // stell, locus, precept, vanquish, conquer
  ...erekirMechs, // merui, cleroi, anthicus, tecta, collaris
  ...erekirAir, // elude, avert, obviate, quell, disrupt, evoke, incite, emanate
  ...erekirMissiles, // anthicus-missile, quell-missile, disrupt-missile
];
