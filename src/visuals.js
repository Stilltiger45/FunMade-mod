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
        bullet: {
          lifetime: 60,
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
          lifetime: 13,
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
          lifetime: 27,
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
          lifetime: 15,
          shootEffect: "shootBig",
          hitEffect: "blastExplosion",
          despawnSound: "explosion",
          fragBullet: {
            lifetime: 20,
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
          lifetime: 57,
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
          lifetime: 35,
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
          lifetime: 25,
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
          lifetime: 70,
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
          lifetime: 80,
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
            lifetime: 90,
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
          lifetime: 32,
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
          lifetime: 50,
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
          lifetime: 25,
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
          lifetime: 50,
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
          lifetime: 35,
          backColor: "98ffa9",
          frontColor: "ffffff",
        },
      },
      {
        weapon: {
          shootSound: "shootLaser",
        },
        bullet: {
          lifetime: 35,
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
          lifetime: 70,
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
          lifetime: 40,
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
          lifetime: 28,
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
            lifetime: 15,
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
          lifetime: 16,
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
            lifetime: 10,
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
          lifetime: 15,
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
          lifetime: 35,
          smokeEffect: "shootSmokeTitan",
          hitColor: "feb380",
          backColor: "feb380",
          trailColor: "feb380",
          frontColor: "ffffff",
          trailWidth: 4,
          trailLength: 9,
          hitEffect: "massiveExplosion",
          despawnEffect: "massiveExplosion",
          shootEffect: {
            type: "ExplosionEffect",
            lifetime: 40,
            waveStroke: 4,
            waveColor: "feb380",
            sparkColor: "feb380",
            waveRad: 15,
            smokeSize: 5,
            smokes: 8,
            smokeSizeBase: 0,
            smokeColor: "feb380",
            sparks: 8,
            sparkRad: 40,
            sparkLen: 4,
            sparkStroke: 3,
          },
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
          lifetime: 46,
          trailLength: 27,
          trailWidth: 2.5,
          trailColor: "8ca9e8",
          hitEffect: [
            "hitSquaresColor",
            {
              type: "WaveEffect",
              colorFrom: "8ca9e8",
              colorTo: "8ca9e8",
              lifetime: 9,
              strokeFrom: 2,
            },
          ],
          despawnEffect: [
            "hitSquaresColor",
            {
              type: "WaveEffect",
              colorFrom: "8ca9e8",
              colorTo: "8ca9e8",
              lifetime: 9,
              strokeFrom: 2,
            },
          ],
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
          lifetime: 40,
          trailWidth: 2,
          trailLength: 4,
          trailEffect: "missileTrail",
          despawnSound: "explosionCleroi",
          hitEffect: [
            "hitBulletColor",
            {
              type: "WaveEffect",
              colorFrom: "8ca9e8",
              colorTo: "8ca9e8",
              lifetime: 9,
              strokeFrom: 3,
            },
          ],
          despawnEffect: [
            "hitBulletColor",
            {
              type: "WaveEffect",
              colorFrom: "8ca9e8",
              colorTo: "8ca9e8",
              lifetime: 9,
              strokeFrom: 3,
            },
          ],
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
          shootEffect: [
            "shootBigColor",
            {
              type: "WaveEffect",
              colorFrom: "8ca9e8",
              colorTo: "8ca9e8",
              sizeTo: 15,
              lifetime: 12,
              strokeFrom: 3,
            },
          ],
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
          lifetime: 55,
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
          hitEffect: {
            type: "ExplosionEffect",
            lifetime: 20,
            waveStroke: 2,
            waveColor: "8ca9e8",
            sparkColor: "8ca9e8",
            waveRad: 12,
            smokeSize: 0,
            smokeSizeBase: 0,
            sparks: 10,
            sparkRad: 35,
            sparkLen: 4,
            sparkStroke: 1.5,
          },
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
          lifetime: 60,
          shootEffect: "shootBigColor",
          smokeEffect: "shootSmokeSquareBig",
          frontColor: "ffffff",
          trailEffect: [
            "artilleryTrail",
            "artilleryTrailSmoke",
          ],
          lightColor: "8ca9e8",
          trailColor: "8ca9e8",
          hitColor: "8ca9e8",
          backColor: "8ca9e8",
          lightRadius: 40,
          lightOpacity: 0.7,
          trailWidth: 4.5,
          trailLength: 19,
          despawnSound: "explosionDull",
          hitEffect: {
            type: "ExplosionEffect",
            lifetime: 50,
            waveStroke: 5,
            waveColor: "8ca9e8",
            sparkColor: "8ca9e8",
            waveRad: 45,
            smokeSize: 0,
            smokeSizeBase: 0,
            sparks: 10,
            sparkRad: 25,
            sparkLen: 8,
            sparkStroke: 3,
          },
          despawnEffect: {
            type: "ExplosionEffect",
            lifetime: 50,
            waveStroke: 5,
            waveColor: "8ca9e8",
            sparkColor: "8ca9e8",
            waveRad: 45,
            smokeSize: 0,
            smokeSizeBase: 0,
            sparks: 10,
            sparkRad: 25,
            sparkLen: 8,
            sparkStroke: 3,
          },
          despawnShake: 5,
          fragBullet: {
            lifetime: 40,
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
            hitEffect: [
              {
                type: "ExplosionEffect",
                lifetime: 30,
                waveStroke: 2,
                waveColor: "8ca9e8",
                sparkColor: "8ca9e8",
                waveRad: 5,
                smokeSize: 0,
                smokeSizeBase: 0,
                sparks: 5,
                sparkRad: 20,
                sparkLen: 6,
                sparkStroke: 2,
              },
              "blastExplosion",
            ],
            despawnEffect: [
              {
                type: "ExplosionEffect",
                lifetime: 30,
                waveStroke: 2,
                waveColor: "8ca9e8",
                sparkColor: "8ca9e8",
                waveRad: 5,
                smokeSize: 0,
                smokeSizeBase: 0,
                sparks: 5,
                sparkRad: 20,
                sparkLen: 6,
                sparkStroke: 2,
              },
              "blastExplosion",
            ],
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
          lifetime: 30,
          shootEffect: "sparkShoot",
          smokeEffect: "shootBigSmoke",
          hitColor: "a393fe",
          backColor: "a393fe",
          trailColor: "a393fe",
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
      engines: [
        {
          x: 8.75,
          y: -9.5,
          radius: 3,
          rotation: 315,
        },
        {
          x: -8.75,
          y: -9.5,
          radius: 3,
          rotation: 225,
        },
        {
          x: 9.75,
          y: -4,
          radius: 3,
          rotation: 315,
        },
        {
          x: -9.75,
          y: -4,
          radius: 3,
          rotation: 225,
        },
      ],
    },
    weapons: [
      {
        weapon: {
          shootSound: "shootAvert",
          layerOffset: -0.01,
        },
        bullet: {
          lifetime: 18,
          shootEffect: "sparkShoot",
          smokeEffect: "shootBigSmoke",
          hitColor: "a393fe",
          backColor: "a393fe",
          trailColor: "a393fe",
          frontColor: "ffffff",
          trailWidth: 1.5,
          trailLength: 5,
          hitEffect: [
            "hitSquaresColor",
            "squareWaveEffect",
          ],
          despawnEffect: [
            "hitSquaresColor",
            "squareWaveEffect",
          ],
          fragBullet: {
            lifetime: 14,
            hitColor: "a393fe",
            backColor: "a393fe",
            trailColor: "a393fe",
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
      engines: [
        {
          x: 9.5,
          y: -11.5,
          radius: 3.1,
          rotation: 315,
        },
        {
          x: -9.5,
          y: -11.5,
          radius: 3.1,
          rotation: 225,
        },
      ],
    },
    weapons: [
      {
        weapon: {
          shootSound: "explosionObviate",
        },
        bullet: {
          shootEffect: [
            "shootTitan",
            {
              type: "WaveEffect",
              colorTo: "6d56bf",
              sizeTo: 26,
              lifetime: 14,
              strokeFrom: 4,
            },
          ],
          smokeEffect: "shootSmokeTitan",
          hitColor: "bf92f9",
          despawnSound: "explosionArtilleryShock",
          sprite: "large-orb",
          trailEffect: "missileTrail",
          lifetime: 60,
          backColor: "6d56bf",
          frontColor: "bf92f9",
          trailColor: "6d56bf",
          trailLength: 12,
          trailWidth: 2.2,
          despawnEffect: {
            type: "ExplosionEffect",
            waveColor: "bf92f9",
            smokeColor: "7f7f7f",
            sparkColor: "665c9f",
            waveStroke: 4,
            waveRad: 40,
          },
          hitEffect: {
            type: "ExplosionEffect",
            waveColor: "bf92f9",
            smokeColor: "7f7f7f",
            sparkColor: "665c9f",
            waveStroke: 4,
            waveRad: 40,
          },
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
      engines: [
        {
          x: 15.5,
          y: -15,
          radius: 3.9,
          rotation: 315,
        },
        {
          x: -15.5,
          y: -15,
          radius: 3.9,
          rotation: 225,
        },
        {
          x: 18,
          y: -7.25,
          radius: 3,
          rotation: 315,
        },
        {
          x: -18,
          y: -7.25,
          radius: 3,
          rotation: 225,
        },
      ],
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
      engines: [
        {
          x: 23.75,
          y: -14,
          radius: 5,
          rotation: 330,
        },
        {
          x: -23.75,
          y: -14,
          radius: 5,
          rotation: 210,
        },
        {
          x: 22.25,
          y: -23.75,
          radius: 4,
          rotation: 315,
        },
        {
          x: -22.25,
          y: -23.75,
          radius: 4,
          rotation: 225,
        },
      ],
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
          hitColor: "a393fe",
        },
      },
    ],
  },

  // evoke
  evoke: {
    unit: {
      engineSize: 0,
      engines: [
        {
          x: 5.25,
          y: 4.75,
          radius: 2.2,
          rotation: 45,
        },
        {
          x: -5.25,
          y: 4.75,
          radius: 2.2,
          rotation: 135,
        },
        {
          x: 5.75,
          y: -5.5,
          radius: 2.2,
          rotation: 315,
        },
        {
          x: -5.75,
          y: -5.5,
          radius: 2.2,
          rotation: 225,
        },
      ],
    },
  },

  // incite
  incite: {
    unit: {
      engineOffset: 7.2,
      engineSize: 3.1,
      engines: [
        {
          x: 6.25,
          y: -0.25,
          radius: 2.4,
          rotation: 300,
        },
        {
          x: -6.25,
          y: -0.25,
          radius: 2.4,
          rotation: 240,
        },
      ],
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
      engines: [
        {
          x: 8.75,
          y: -3.25,
          radius: 2.7,
          rotation: 315,
        },
        {
          x: -8.75,
          y: -3.25,
          radius: 2.7,
          rotation: 225,
        },
        {
          x: 7,
          y: -8.75,
          radius: 2.7,
          rotation: 315,
        },
        {
          x: -7,
          y: -8.75,
          radius: 2.7,
          rotation: 225,
        },
      ],
    },
  },

  // anthicus-missile
  "anthicus-missile": {
    unit: {
      trailColor: "8ca9e8",
      engineSize: 1.75,
      outlineColor: "2d2f39",
    },
    weapons: [
      {
        weapon: {
          shootOnDeathEffect: "massiveExplosion",
        },
        bullet: {
          shootEffect: [
            {
              type: "WrapEffect",
              effect: "dynamicSpikes",
              color: "8ca9e8",
              rotation: 24,
            },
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

  // quell-missile
  "quell-missile": {
    unit: {
      outlineColor: "2d2f39",
      engineColor: "6d56bf",
    },
    weapons: [
      {
        weapon: {
          shootOnDeathEffect: "massiveExplosion",
        },
        bullet: {
          shootEffect: {
            type: "WrapEffect",
            effect: "shootQuellPulse",
            color: "a393fe",
          },
        },
      },
    ],
  },

  // disrupt-missile
  "disrupt-missile": {
    unit: {
      outlineColor: "2d2f39",
      engineSize: 3,
      engineColor: "6d56bf",
    },
    weapons: [
      {
        weapon: {
          shootOnDeathEffect: "massiveExplosion",
        },
        bullet: {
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

};
