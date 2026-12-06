// Эффекты, звуки, цвета и спрайты, перенесённые из Mindustry v160.8,
// core/src/mindustry/content/UnitTypes.java (и graphics/Pal.java для цветов).
//
// JSON-контент Mindustry умеет ссылаться на ванильные эффекты и звуки по имени:
//   "shootEffect": "shootBig"      -> Fx.shootBig
//   "shootSound": "shootStell"     -> Sounds.shootStell
//   "backColor": "feb380"          -> Color.valueOf("feb380")
// build.js подмешивает эти поля в content/units/*.json: сначала то, что задано
// в src/units/*.js, затем недостающее отсюда (кроме sprite — он всегда из оригинала).
//
// Значения перенесены из исходника игры. Для нового юнита допишите блок вручную,
// сверяясь с UnitTypes.java: поля называются так же, как в Java.

export default {
  // dagger
  dagger: {
    weapons: [
      {
        weapon: {
          ejectEffect: "casing1",
        },
      },
    ],
  },

  // mace
  mace: {
    weapons: [
      {
        weapon: {
          shootSound: "shootFlame",
        },
        bullet: {
          shootEffect: "shootSmallFlame",
          hitEffect: "hitFlameSmall",
        },
      },
    ],
  },

  // fortress
  fortress: {
    unit: {
      stepSound: "mechStepSmall",
    },
    weapons: [
      {
        weapon: {
          ejectEffect: "casing2",
          shootSound: "shootArtillery",
        },
        bullet: {
          sprite: "shell",
          hitEffect: "blastExplosion",
          backColor: "f9c27a",
          frontColor: "fff8e8",
        },
      },
    ],
  },

  // scepter
  scepter: {
    unit: {
      stepSound: "mechStep",
    },
    weapons: [
      {
        weapon: {
          ejectEffect: "casing3",
          shootSound: "shootScepter",
        },
        bullet: {
          shootEffect: "shootBig",
          hitEffect: "blastExplosion",
          lightningColor: "f3e979",
          despawnSound: "shockBullet",
        },
      },
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootScepterSecondary",
        },
      },
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootScepterSecondary",
        },
      },
    ],
  },

  // reign
  reign: {
    unit: {
      stepSound: "mechStepHeavy",
    },
    weapons: [
      {
        weapon: {
          ejectEffect: "casing4",
          shootSound: "shootReign",
        },
        bullet: {
          shootEffect: "shootBig",
          hitEffect: "blastExplosion",
          despawnSound: "explosion",
          fragBullet: {
            hitEffect: "flakExplosion",
          },
        },
      },
    ],
  },

  // atrax
  atrax: {
    unit: {
      stepSound: "walkerStepSmall",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootAtrax",
        },
        bullet: {
          shootEffect: "shootSmall",
        },
      },
    ],
  },

  // spiroct
  spiroct: {
    unit: {
      stepSound: "walkerStepSmall",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootSap",
        },
        bullet: {
          shootEffect: "shootSmall",
          hitColor: "bf92f9",
          color: "bf92f9",
        },
      },
      {
        weapon: {
          shootSound: "shootSap",
        },
        bullet: {
          shootEffect: "shootSmall",
          hitColor: "bf92f9",
          color: "bf92f9",
        },
      },
    ],
  },

  // arkyid
  arkyid: {
    unit: {
      stepSound: "walkerStep",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootSap",
        },
      },
      {
        weapon: {
          shootSound: "shootSap",
        },
      },
      {
        weapon: {
          shootSound: "shootSap",
        },
      },
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootArtillerySap",
        },
        bullet: {
          hitEffect: "sapExplosion",
          despawnSound: "explosionArtilleryShock",
          backColor: "6d56bf",
          frontColor: "bf92f9",
          lightningColor: "bf92f9",
          smokeEffect: "shootBigSmoke2",
        },
      },
    ],
  },

  // toxopid
  toxopid: {
    unit: {
      lightRadius: 140,
      stepSound: "walkerStep",
    },
    weapons: [
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootToxopidShotgun",
        },
        bullet: {
          fromColor: "bf92f9",
          toColor: "6d56bf",
          shootEffect: "sparkShoot",
          smokeEffect: "sparkShoot",
        },
      },
      {
        weapon: {
          ejectEffect: "casing3",
          shootSound: "shootArtillerySapBig",
        },
        bullet: {
          despawnSound: "explosionArtilleryShockBig",
          hitEffect: "sapExplosion",
          backColor: "6d56bf",
          frontColor: "bf92f9",
          lightningColor: "bf92f9",
          smokeEffect: "shootBigSmoke2",
          hitShake: 10,
          lightRadius: 40,
          lightColor: "665c9f",
          lightOpacity: 0.6,
          fragBullet: {
            despawnSound: "explosionArtilleryShock",
            hitEffect: "sapExplosion",
            backColor: "6d56bf",
            frontColor: "bf92f9",
            lightningColor: "bf92f9",
            smokeEffect: "shootBigSmoke2",
            hitShake: 5,
            lightRadius: 30,
            lightColor: "665c9f",
            lightOpacity: 0.5,
          },
        },
      },
    ],
  },

  // crawler
  crawler: {
    unit: {
      stepSound: "walkerStepTiny",
    },
    weapons: [
      {
        weapon: {
          shootSound: "explosionCrawler",
        },
        bullet: {
          hitEffect: "pulverize",
        },
      },
    ],
  },

  // flare
  flare: {
    unit: {
      engineOffset: 5.75,
      moveSound: "loopThruster",
    },
    weapons: [
      {
        weapon: {
          ejectEffect: "casing1",
        },
        bullet: {
          shootEffect: "shootSmall",
          smokeEffect: "shootSmallSmoke",
        },
      },
    ],
  },

  // horizon
  horizon: {
    unit: {
      engineOffset: 7.8,
      moveSound: "loopThruster",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootHorizon",
        },
        bullet: {
          hitEffect: "flakExplosion",
        },
      },
    ],
  },

  // zenith
  zenith: {
    unit: {
      engineOffset: 12,
      engineSize: 3,
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMissileLong",
        },
        bullet: {
          trailColor: "d06b53",
          backColor: "d06b53",
          frontColor: "ffa665",
          hitEffect: "blastExplosion",
          despawnEffect: "blastExplosion",
        },
      },
    ],
  },

  // antumbra
  antumbra: {
    unit: {
      engineOffset: 21,
      engineSize: 5.3,
      loopSound: "loopHover",
    },
    weapons: [
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootMissile",
        },
      },
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootMissile",
        },
      },
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootSpectre",
        },
        bullet: {
          shootEffect: "shootBig",
        },
      },
    ],
  },

  // eclipse
  eclipse: {
    unit: {
      engineOffset: 38,
      engineSize: 7.3,
      loopSound: "loopHover",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootEclipse",
        },
        bullet: {
          shootEffect: "shockwave",
          colors: [
            "ec7458aa",
            "ff9c5a",
          ],
        },
      },
      {
        weapon: {
          shootSound: "shootCyclone",
        },
      },
      {
        weapon: {
          ejectEffect: "casing1",
          shootSound: "shootCyclone",
        },
      },
    ],
  },

  // mono
  mono: {
    unit: {
      engineSize: 1.8,
      engineOffset: 5.7,
    },
  },

  // poly
  poly: {
    unit: {
      engineOffset: 6.5,
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMissilePlasmaShort",
        },
        bullet: {
          shootEffect: "shootHeal",
          smokeEffect: "hitLaser",
          hitEffect: "hitLaser",
          despawnEffect: "hitLaser",
          frontColor: "ffffff",
          backColor: "98ffa9",
          trailColor: "98ffa9",
        },
      },
    ],
  },

  // mega
  mega: {
    unit: {
      engineOffset: 10.5,
      engineSize: 3,
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootLaser",
        },
        bullet: {
          backColor: "98ffa9",
          frontColor: "ffffff",
        },
      },
      {
        weapon: {
          shootSound: "shootLaser",
        },
        bullet: {
          backColor: "98ffa9",
          frontColor: "ffffff",
        },
      },
    ],
  },

  // quad
  quad: {
    unit: {
      engineOffset: 13,
      engineSize: 7,
      loopSound: "loopHover",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootQuad",
        },
        bullet: {
          sprite: "large-bomb",
          backColor: "98ffa9",
          frontColor: "ffffff",
          hitSound: "explosionQuad",
          hitShake: 4,
          despawnEffect: "greenBomb",
          hitEffect: "massiveExplosion",
        },
      },
    ],
  },

  // oct
  oct: {
    unit: {
      engineOffset: 46,
      engineSize: 7.8,
      loopSound: "loopHover",
    },
  },

  // stell
  stell: {
    weapons: [
      {
        weapon: {
          shootSound: "shootStell",
          layerOffset: 0.0001,
          heatColor: "f9350f",
          cooldownTime: 30,
        },
        bullet: {
          sprite: "missile-large",
          smokeEffect: "shootBigSmoke",
          shootEffect: "shootBigColor",
          hitColor: "feb380",
          backColor: "feb380",
          trailColor: "feb380",
          frontColor: "ffffff",
          trailWidth: 1.7,
          trailLength: 5,
          despawnEffect: "hitBulletColor",
          hitEffect: "hitBulletColor",
        },
      },
    ],
  },

  // locus
  locus: {
    weapons: [
      {
        weapon: {
          shootSound: "shootLocus",
          layerOffset: 0.0001,
          heatColor: "f9350f",
          cooldownTime: 30,
        },
        bullet: {
          hitColor: "feb380",
          hitEffect: "hitBulletColor",
          smokeEffect: "colorSpark",
        },
      },
    ],
  },

  // precept
  precept: {
    weapons: [
      {
        weapon: {
          shootSound: "explosionDull",
          layerOffset: 0.0001,
          heatColor: "f9350f",
          cooldownTime: 30,
        },
        bullet: {
          sprite: "missile-large",
          hitColor: "feb380",
          backColor: "feb380",
          trailColor: "feb380",
          frontColor: "ffffff",
          trailWidth: 2.8,
          trailLength: 8,
          hitEffect: "blastExplosion",
          despawnEffect: "blastExplosion",
          shootEffect: "shootTitan",
          smokeEffect: "shootSmokeTitan",
          trailEffect: "hitSquaresColor",
          fragBullet: {
            sprite: "missile-large",
            hitColor: "feb380",
            backColor: "feb380",
            trailColor: "feb380",
            frontColor: "ffffff",
            trailWidth: 1.7,
            trailLength: 3,
            despawnEffect: "hitBulletColor",
            hitEffect: "hitBulletColor",
          },
        },
      },
    ],
  },

  // vanquish
  vanquish: {
    weapons: [
      {
        weapon: {
          shootSound: "shootTank",
          layerOffset: 0.0001,
          heatColor: "f9350f",
          cooldownTime: 80,
        },
        bullet: {
          sprite: "missile-large",
          shootEffect: "shootTitan",
          smokeEffect: "shootSmokeTitan",
          hitColor: "feb380",
          backColor: "feb380",
          trailColor: "feb380",
          frontColor: "ffffff",
          trailWidth: 3.1,
          trailLength: 8,
          hitEffect: "blastExplosion",
          despawnEffect: "blastExplosion",
          despawnSound: "explosionDull",
          fragBullet: {
            sprite: "missile-large",
            hitColor: "feb380",
            backColor: "feb380",
            trailColor: "feb380",
            frontColor: "ffffff",
            trailWidth: 2.8,
            trailLength: 6,
            hitEffect: "blastExplosion",
            despawnEffect: "blastExplosion",
          },
        },
      },
      {
        weapon: {
          shootSound: "shootStell",
        },
        bullet: {
          sprite: "missile-large",
          shootEffect: "sparkShoot",
          smokeEffect: "shootBigSmoke",
          hitColor: "feb380",
          backColor: "feb380",
          trailColor: "feb380",
          frontColor: "ffffff",
          trailWidth: 2.5,
          trailLength: 5,
          hitEffect: "blastExplosion",
          despawnEffect: "hitBulletColor",
        },
      },
    ],
  },

  // conquer
  conquer: {
    weapons: [
      {
        weapon: {
          shootSound: "shootConquer",
          layerOffset: 0.1,
          heatColor: "f9350f",
          cooldownTime: 110,
        },
        bullet: {
          sprite: "missile-large",
          smokeEffect: "shootSmokeTitan",
          hitColor: "feb380",
          backColor: "feb380",
          trailColor: "feb380",
          frontColor: "ffffff",
          trailWidth: 4,
          trailLength: 9,
          hitEffect: "massiveExplosion",
          despawnEffect: "massiveExplosion",
        },
      },
    ],
  },

  // merui
  merui: {
    unit: {
      stepSound: "walkerStepTiny",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMerui",
          cooldownTime: 42,
          heatColor: "ab3400",
        },
        bullet: {
          shootEffect: "shootSmallColor",
          backColor: "8ca9e8",
          hitColor: "8ca9e8",
          frontColor: "ffffff",
          trailLength: 27,
          trailWidth: 2.5,
          hitEffect: "hitSquaresColor",
          despawnEffect: "hitSquaresColor",
        },
      },
    ],
  },

  // cleroi
  cleroi: {
    unit: {
      stepSound: "walkerStepSmall",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootCleroi",
          layerOffset: -0.002,
          heatColor: "ff0000",
          cooldownTime: 25,
        },
        bullet: {
          backColor: "8ca9e8",
          trailColor: "8ca9e8",
          hitColor: "8ca9e8",
          frontColor: "ffffff",
          trailWidth: 2,
          trailLength: 4,
          trailEffect: "missileTrail",
          despawnSound: "explosionCleroi",
          hitEffect: "hitBulletColor",
          despawnEffect: "hitBulletColor",
          shootEffect: "shootBigColor",
          smokeEffect: "shootSmokeSquare",
        },
      },
      {
        bullet: {
          shootSound: "shootLaser",
          shootEffect: "sparkShoot",
          hitEffect: "pointHit",
        },
      },
    ],
  },

  // anthicus
  anthicus: {
    unit: {
      stepSound: "walkerStepSmall",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMissileLarge",
          layerOffset: 0.01,
          heatColor: "ff0000",
          cooldownTime: 60,
        },
        bullet: {
          shootEffect: "shootBigColor",
          smokeEffect: "shootBigSmoke2",
        },
      },
    ],
  },

  // tecta
  tecta: {
    unit: {
      stepSound: "walkerStep",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMalign",
          cooldownTime: 40,
          heatColor: "ff0000",
        },
        bullet: {
          shootEffect: "shootBig2",
          smokeEffect: "shootSmokeTitan",
          frontColor: "ffffff",
          lightColor: "8ca9e8",
          trailColor: "8ca9e8",
          backColor: "8ca9e8",
          lightRadius: 40,
          lightOpacity: 0.7,
          trailWidth: 2.8,
          trailLength: 20,
          despawnSound: "explosionDull",
        },
      },
    ],
  },

  // collaris
  collaris: {
    unit: {
      stepSound: "walkerStep",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootCollaris",
          layerOffset: 0.02,
          heatColor: "ff0000",
        },
        bullet: {
          shootEffect: "shootBigColor",
          smokeEffect: "shootSmokeSquareBig",
          frontColor: "ffffff",
          trailEffect: "artilleryTrail",
          lightColor: "8ca9e8",
          trailColor: "8ca9e8",
          hitColor: "8ca9e8",
          backColor: "8ca9e8",
          lightRadius: 40,
          lightOpacity: 0.7,
          trailWidth: 4.5,
          trailLength: 19,
          despawnSound: "explosionDull",
          despawnShake: 5,
          fragBullet: {
            shootEffect: "shootBigColor",
            smokeEffect: "shootSmokeSquareBig",
            frontColor: "ffffff",
            lightColor: "8ca9e8",
            trailColor: "8ca9e8",
            hitColor: "8ca9e8",
            backColor: "8ca9e8",
            lightRadius: 40,
            lightOpacity: 0.7,
            trailWidth: 2.2,
            trailLength: 7,
            hitEffect: "blastExplosion",
            despawnEffect: "blastExplosion",
          },
        },
      },
    ],
  },

  // elude
  elude: {
    unit: {
      engineOffset: 7,
      engineSize: 2,
      moveSound: "loopExtract",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootElude",
          baseRotation: -35,
        },
        bullet: {
          shootEffect: "sparkShoot",
          smokeEffect: "shootBigSmoke",
          frontColor: "ffffff",
          trailWidth: 1.5,
          trailLength: 5,
          hitEffect: "hitBulletColor",
          despawnEffect: "hitBulletColor",
        },
      },
    ],
  },

  // avert
  avert: {
    unit: {
      engineSize: 0,
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootAvert",
          layerOffset: -0.01,
        },
        bullet: {
          shootEffect: "sparkShoot",
          smokeEffect: "shootBigSmoke",
          frontColor: "ffffff",
          trailWidth: 1.5,
          trailLength: 5,
          hitEffect: "hitSquaresColor",
          despawnEffect: "hitSquaresColor",
          fragBullet: {
            frontColor: "ffffff",
            trailWidth: 1.2,
            trailLength: 4,
            hitEffect: "hitBulletColor",
            despawnEffect: "hitBulletColor",
          },
        },
      },
    ],
  },

  // obviate
  obviate: {
    unit: {
      engineSize: 4.3,
    },
    weapons: [
      {
        weapon: {
          shootSound: "explosionObviate",
        },
        bullet: {
          shootEffect: "shootTitan",
          smokeEffect: "shootSmokeTitan",
          hitColor: "bf92f9",
          despawnSound: "explosionArtilleryShock",
          sprite: "large-orb",
          trailEffect: "missileTrail",
          backColor: "6d56bf",
          frontColor: "bf92f9",
          trailColor: "6d56bf",
          trailLength: 12,
          trailWidth: 2.2,
          lightningColor: "bf92f9",
        },
      },
    ],
  },

  // quell
  quell: {
    unit: {
      engineSize: 4.8,
      loopSound: "loopHover",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMissileSmall",
          layerOffset: -0.001,
        },
        bullet: {
          sprite: "missile-large",
          shootEffect: "shootBig",
          smokeEffect: "shootBigSmoke2",
          hitColor: "6d56bf",
          backColor: "6d56bf",
          trailColor: "6d56bf",
          trailWidth: 3,
          trailLength: 12,
          hitEffect: "hitBulletColor",
          despawnEffect: "hitBulletColor",
        },
      },
    ],
  },

  // disrupt
  disrupt: {
    unit: {
      engineSize: 6,
      engineOffset: 25.25,
      loopSound: "loopHover",
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootMissileLarge",
          layerOffset: -20,
        },
        bullet: {
          shootEffect: "sparkShoot",
          smokeEffect: "shootSmokeTitan",
        },
      },
    ],
  },

  // evoke
  evoke: {
    unit: {
      engineSize: 0,
    },
  },

  // incite
  incite: {
    unit: {
      engineOffset: 7.2,
      engineSize: 3.1,
    },
    weapons: [
      {
        weapon: {
          layerOffset: -0.001,
        },
      },
    ],
  },

  // emanate
  emanate: {
    unit: {
      engineOffset: 7.5,
      engineSize: 3.4,
    },
  },

};
