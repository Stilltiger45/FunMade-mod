// Collaris — Erekir, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/mechs/collaris/ (имя файла = fm-collaris.png и fm-collaris-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "collaris",
  "displayName": "Collaris",
  "description": "Fires long-range fragmenting artillery at enemy targets. Can step over most terrain.",
  "descriptionRu": "Бьёт дальнобойной артиллерией, рассыпающейся осколками. Переступает большинство препятствий.",
  "sprite": "sprites/units/erekir/mechs/collaris/fm-collaris.png",
  "template": "ErekirUnitType",
  "type": "legs",
  "drag": 0.1,
  "speed": 1.1,
  "hitSize": 44,
  "health": 18000,
  "armor": 9,
  "rotateSpeed": 1.6,
  "lockLegBase": true,
  "legContinuousMove": true,
  "legStraightness": 0.6,
  "baseLegStraightness": 0.5,
  "legCount": 8,
  "legLength": 30,
  "legForwardScl": 2.1,
  "legMoveSpace": 1.05,
  "rippleScale": 1.2,
  "stepShake": 0.5,
  "legGroupSize": 2,
  "legExtension": -6,
  "legBaseOffset": 19,
  "legStraightLength": 0.9,
  "legMaxLength": 1.2,
  "legSplashDamage": 32,
  "legSplashRange": 32,
  "drownTimeMultiplier": 0.5,
  "hovering": true,
  "shadowElevation": 0.4,
  "targetAir": false,
  "weapons": [
    {
      "name": "fm-collaris-weapon",
      "mirror": true,
      "rotationLimit": 30,
      "rotateSpeed": 0.4,
      "rotate": true,
      "x": 12,
      "y": -7,
      "shootY": 16,
      "recoil": 4,
      "reload": 130,
      "cooldownTime": 156,
      "shake": 7,
      "shadow": 10,
      "shootStatus": "slow",
      "shootStatusDuration": 300,
      "shoot": {
        "shots": 1
      },
      "bullet": {
        "type": "ArtilleryBulletType",
        "speed": 5.5,
        "damage": 260,
        "collidesTiles": true,
        "collides": true,
        "lifetime": 60,
        "width": 18,
        "height": 24,
        "rangeOverride": 385,
        "splashDamage": 120,
        "splashDamageRadius": 36,
        "fragBullets": 15,
        "fragVelocityMin": 0.5,
        "fragRandomSpread": 130,
        "fragLifeMin": 0.3,
        "despawnShake": 5,
        "fragBullet": {
          "type": "BasicBulletType",
          "speed": 5.5,
          "damage": 37,
          "pierceCap": 2,
          "pierceBuilding": true,
          "homingPower": 0.09,
          "homingRange": 150,
          "lifetime": 40,
          "width": 12,
          "height": 20,
          "collidesAir": false,
          "splashDamage": 35,
          "splashDamageRadius": 30,
          "shootEffect": "shootBigColor",
          "smokeEffect": "shootSmokeSquareBig",
          "frontColor": "ffffff",
          "lightColor": "8ca9e8",
          "trailColor": "8ca9e8",
          "hitColor": "8ca9e8",
          "backColor": "8ca9e8",
          "lightRadius": 40,
          "lightOpacity": 0.7,
          "trailWidth": 2.2,
          "trailLength": 7,
          "hitEffect": [
            {
              "type": "ExplosionEffect",
              "lifetime": 30,
              "waveStroke": 2,
              "waveColor": "8ca9e8",
              "sparkColor": "8ca9e8",
              "waveRad": 5,
              "smokeSize": 0,
              "smokeSizeBase": 0,
              "sparks": 5,
              "sparkRad": 20,
              "sparkLen": 6,
              "sparkStroke": 2
            },
            "blastExplosion"
          ],
          "despawnEffect": [
            {
              "type": "ExplosionEffect",
              "lifetime": 30,
              "waveStroke": 2,
              "waveColor": "8ca9e8",
              "sparkColor": "8ca9e8",
              "waveRad": 5,
              "smokeSize": 0,
              "smokeSizeBase": 0,
              "sparks": 5,
              "sparkRad": 20,
              "sparkLen": 6,
              "sparkStroke": 2
            },
            "blastExplosion"
          ]
        },
        "shootEffect": "shootBigColor",
        "smokeEffect": "shootSmokeSquareBig",
        "frontColor": "ffffff",
        "trailEffect": [
          "artilleryTrail",
          "artilleryTrailSmoke"
        ],
        "lightColor": "8ca9e8",
        "trailColor": "8ca9e8",
        "hitColor": "8ca9e8",
        "backColor": "8ca9e8",
        "lightRadius": 40,
        "lightOpacity": 0.7,
        "trailWidth": 4.5,
        "trailLength": 19,
        "despawnSound": "explosionDull",
        "hitEffect": {
          "type": "ExplosionEffect",
          "lifetime": 50,
          "waveStroke": 5,
          "waveColor": "8ca9e8",
          "sparkColor": "8ca9e8",
          "waveRad": 45,
          "smokeSize": 0,
          "smokeSizeBase": 0,
          "sparks": 10,
          "sparkRad": 25,
          "sparkLen": 8,
          "sparkStroke": 3
        },
        "despawnEffect": {
          "type": "ExplosionEffect",
          "lifetime": 50,
          "waveStroke": 5,
          "waveColor": "8ca9e8",
          "sparkColor": "8ca9e8",
          "waveRad": 45,
          "smokeSize": 0,
          "smokeSizeBase": 0,
          "sparks": 10,
          "sparkRad": 25,
          "sparkLen": 8,
          "sparkStroke": 3
        }
      },
      "shootSound": "shootCollaris",
      "layerOffset": 0.02,
      "heatColor": "ff0000",
      "parts": [
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "under": true,
          "layerOffset": -0.001,
          "heatColor": "8ca9e8",
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.2
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          },
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.1
              }
            ]
          },
          "x": 3.375,
          "y": 2.5,
          "moveY": 1,
          "moveX": 0,
          "moveRot": -45,
          "moves": [
            {
              "progress": {
                "type": "reload",
                "operations": [
                  {
                    "op": "inv"
                  },
                  {
                    "op": "mul",
                    "amount": 1.8
                  },
                  {
                    "op": "inv"
                  },
                  {
                    "op": "curve",
                    "offset": 0,
                    "duration": 0.2
                  }
                ]
              },
              "x": 0,
              "y": 0,
              "rot": 36
            }
          ]
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "under": true,
          "layerOffset": -0.001,
          "heatColor": "8ca9e8",
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.2
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          },
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.1
              }
            ]
          },
          "x": 3.375,
          "y": 0.5,
          "moveY": 0,
          "moveX": 0.3,
          "moveRot": -62,
          "moves": [
            {
              "progress": {
                "type": "reload",
                "operations": [
                  {
                    "op": "inv"
                  },
                  {
                    "op": "mul",
                    "amount": 1.8
                  },
                  {
                    "op": "inv"
                  },
                  {
                    "op": "curve",
                    "offset": 0.2,
                    "duration": 0.2
                  }
                ]
              },
              "x": 0,
              "y": 0,
              "rot": 36
            }
          ]
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "under": true,
          "layerOffset": -0.001,
          "heatColor": "8ca9e8",
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.2
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          },
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.1
              }
            ]
          },
          "x": 3.375,
          "y": -1.5,
          "moveY": -1,
          "moveX": 0.6,
          "moveRot": -79,
          "moves": [
            {
              "progress": {
                "type": "reload",
                "operations": [
                  {
                    "op": "inv"
                  },
                  {
                    "op": "mul",
                    "amount": 1.8
                  },
                  {
                    "op": "inv"
                  },
                  {
                    "op": "curve",
                    "offset": 0.4,
                    "duration": 0.2
                  }
                ]
              },
              "x": 0,
              "y": 0,
              "rot": 36
            }
          ]
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "under": true,
          "layerOffset": -0.001,
          "heatColor": "8ca9e8",
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.2
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          },
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.1
              }
            ]
          },
          "x": 3.375,
          "y": -3.5,
          "moveY": -2,
          "moveX": 0.8999999999999999,
          "moveRot": -96,
          "moves": [
            {
              "progress": {
                "type": "reload",
                "operations": [
                  {
                    "op": "inv"
                  },
                  {
                    "op": "mul",
                    "amount": 1.8
                  },
                  {
                    "op": "inv"
                  },
                  {
                    "op": "curve",
                    "offset": 0.6,
                    "duration": 0.2
                  }
                ]
              },
              "x": 0,
              "y": 0,
              "rot": 36
            }
          ]
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "under": true,
          "layerOffset": -0.001,
          "heatColor": "8ca9e8",
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.2
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          },
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.1
              }
            ]
          },
          "x": 3.375,
          "y": -5.5,
          "moveY": -3,
          "moveX": 1.2,
          "moveRot": -113,
          "moves": [
            {
              "progress": {
                "type": "reload",
                "operations": [
                  {
                    "op": "inv"
                  },
                  {
                    "op": "mul",
                    "amount": 1.8
                  },
                  {
                    "op": "inv"
                  },
                  {
                    "op": "curve",
                    "offset": 0.8,
                    "duration": 0.2
                  }
                ]
              },
              "x": 0,
              "y": 0,
              "rot": 36
            }
          ]
        }
      ]
    }
  ],
  "stepSound": "walkerStep"
};
