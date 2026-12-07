// Юниты-ракеты Erekir: anthicus-missile, quell-missile, disrupt-missile.
//
// Источник: Anuken/Mindustry v160.8, core/src/mindustry/content/UnitTypes.java.
// В оригинале это MissileUnitType, который создаётся не фабрикой, а самим
// оружием (spawnUnit внутри пули), летит по MissileAI и взрывается на смерти
// через weapon.shootOnDeath. Поэтому template: "MissileUnitType" — он уже
// включает flying, physics = false, TimedKillUnit, MissileAI, hidden = true
// и lifetime = 1.7 с; ниже переопределены только отличия.
//
// Спрайты: sprites/units/fm-anthicus-missile.png и т.д. (взяты из
// core/assets-raw/sprites/units/weapons, там же лежат оригиналы).

export default [
  {
    id: "anthicus-missile",
    displayName: "Anthicus Missile",
    description: "Homing missile launched by the Anthicus.",
    descriptionRu: "Самонаводящаяся ракета, которую запускает Anthicus.",
    template: "MissileUnitType",
    speed: 3.35,
    maxRange: 6,
    lifetime: 100,
    health: 55,
    lowAltitude: true,
    outlineColor: "2d2f39",
    trailColor: "8ca9e8",
    engineColor: "8ca9e8",
    engineSize: 1.75,
    weapons: [
      {
        shootSound: "none",
        shootCone: 360,
        mirror: false,
        reload: 1,
        // взрыв происходит не от пули, а в момент смерти ракеты
        shootOnDeath: true,
        shootOnDeathEffect: "massiveExplosion",
        bullet: {
          type: "ExplosionBulletType",
          splashDamage: 140,
          splashDamageRadius: 25,
          collidesAir: false,
          shootEffect: [
            { type: "WrapEffect", effect: "dynamicSpikes", color: "8ca9e8", rotation: 24 },
            {
              type: "WaveEffect",
              colorFrom: "8ca9e8",
              colorTo: "8ca9e8",
              sizeTo: 40,
              lifetime: 12,
              strokeFrom: 4,
            },
          ],
        },
      },
    ],
  },

  {
    id: "quell-missile",
    displayName: "Quell Missile",
    description: "Plasma missile launched by the Quell.",
    descriptionRu: "Плазменная ракета, которую запускает Quell.",
    template: "MissileUnitType",
    targetAir: false,
    speed: 4.3,
    maxRange: 6,
    // Ракета стартует сразу из ствола (spawnUnit), поэтому летит всю
    // дистанцию сама: 1.4 c (в оригинале 0.496 c летела пуля + 0.904 c ракета)
    // → 84 тика * 4.3 = 361.2 — ровно rangeOverride оружия.
    lifetime: 84,
    health: 45,
    outlineColor: "2d2f39",
    trailColor: "6d56bf",
    engineColor: "6d56bf",
    loopSoundVolume: 0.1,
    weapons: [
      {
        shootSound: "none",
        shootCone: 360,
        mirror: false,
        reload: 1,
        shootOnDeath: true,
        shootOnDeathEffect: "massiveExplosion",
        bullet: {
          type: "ExplosionBulletType",
          splashDamage: 110,
          splashDamageRadius: 25,
          collidesAir: false,
          shootEffect: { type: "WrapEffect", effect: "shootQuellPulse", color: "a393fe" },
        },
      },
    ],
  },

  {
    id: "disrupt-missile",
    displayName: "Disrupt Missile",
    description: "Long-range suppression missile launched by the Disrupt.",
    descriptionRu: "Дальнобойная ракета подавления, которую запускает Disrupt.",
    template: "MissileUnitType",
    targetAir: false,
    speed: 4.6,
    maxRange: 5,
    health: 70,
    homingDelay: 10,
    lowAltitude: true,
    engineSize: 3,
    outlineColor: "2d2f39",
    engineColor: "6d56bf",
    trailColor: "6d56bf",
    deathExplosionEffect: "none",
    loopSoundVolume: 0.1,
    weapons: [
      {
        shootSound: "none",
        shootCone: 360,
        mirror: false,
        reload: 1,
        shootOnDeath: true,
        shootOnDeathEffect: "massiveExplosion",
        bullet: {
          type: "ExplosionBulletType",
          splashDamage: 140,
          splashDamageRadius: 25,
          collidesAir: false,
          suppressionRange: 140,
          shootEffect: {
            type: "ExplosionEffect",
            lifetime: 50,
            waveStroke: 5,
            waveLife: 12,
            waveColor: "b8a6ff",
            sparkColor: "a393fe",
            smokeColor: "a393fe",
            waveRad: 40,
            smokeSize: 4,
            smokes: 7,
            smokeSizeBase: 0,
            sparks: 10,
            sparkRad: 40,
            sparkLen: 6,
            sparkStroke: 2,
          },
        },
      },
    ],
  },
];
