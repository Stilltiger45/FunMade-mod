// Obviate — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/obviate/ (имя файла = fm-obviate.png и fm-obviate-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "obviate",
  "displayName": "Obviate",
  "description": "Fires twisting pairs of lightning orbs at enemy targets.",
  "descriptionRu": "Запускает закрученные пары электрических сфер по вражеским целям.",
  "sprite": "sprites/units/erekir/air/obviate/fm-obviate.png",
  "template": "ErekirUnitType",
  "type": "flying",
  "flying": true,
  "drag": 0.08,
  "speed": 1.8,
  "rotateSpeed": 2.5,
  "accel": 0.09,
  "health": 2300,
  "armor": 6,
  "hitSize": 25,
  "engineSize": 4.3,
  "engineOffset": 13.5,
  "fogRadius": 25,
  "itemCapacity": 0,
  "lowAltitude": true,
  "weapons": [
    {
      "x": 0,
      "y": -2,
      "shootY": 0,
      "reload": 140,
      "mirror": false,
      "minWarmup": 0.95,
      "shake": 3,
      "cooldownTime": 130,
      "shoot": {
        "type": "ShootHelix",
        "mag": 1,
        "scl": 5
      },
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "large-orb",
        "speed": 3,
        "damage": 75,
        "lifetime": 60,
        "width": 15,
        "height": 15,
        "shrinkX": 0,
        "shrinkY": 0,
        "bulletInterval": 4,
        "intervalBullet": {
          "type": "LightningBulletType",
          "damage": 16,
          "collidesAir": false,
          "ammoMultiplier": 1,
          "lightningLength": 3,
          "lightningLengthRand": 6,
          "buildingDamageMultiplier": 0.25,
          "lightningColor": "bf92f9"
        },
        "lightning": 8,
        "lightningDamage": 17,
        "lightningLength": 2,
        "lightningLengthRand": 8,
        "shootEffect": [
          "shootTitan",
          {
            "type": "WaveEffect",
            "colorTo": "6d56bf",
            "sizeTo": 26,
            "lifetime": 14,
            "strokeFrom": 4
          }
        ],
        "smokeEffect": "shootSmokeTitan",
        "hitColor": "bf92f9",
        "despawnSound": "explosionArtilleryShock",
        "trailEffect": "missileTrail",
        "backColor": "6d56bf",
        "frontColor": "bf92f9",
        "trailColor": "6d56bf",
        "trailLength": 12,
        "trailWidth": 2.2,
        "despawnEffect": {
          "type": "ExplosionEffect",
          "waveColor": "bf92f9",
          "smokeColor": "7f7f7f",
          "sparkColor": "665c9f",
          "waveStroke": 4,
          "waveRad": 40
        },
        "hitEffect": {
          "type": "ExplosionEffect",
          "waveColor": "bf92f9",
          "smokeColor": "7f7f7f",
          "sparkColor": "665c9f",
          "waveStroke": 4,
          "waveRad": 40
        },
        "lightningColor": "bf92f9"
      },
      "shootSound": "explosionObviate"
    }
  ],
  "engines": [
    {
      "x": 9.5,
      "y": -11.5,
      "radius": 3.1,
      "rotation": 315
    },
    {
      "x": -9.5,
      "y": -11.5,
      "radius": 3.1,
      "rotation": 225
    }
  ],
  "parts": [
    {
      "type": "RegionPart",
      "suffix": "-blade",
      "mirror": true,
      "moveRot": -10,
      "moveX": -1,
      "progress": "warmup",
      "moves": [
        {
          "progress": "reload",
          "x": 2,
          "y": 1,
          "rot": -5
        }
      ],
      "children": [
        {
          "type": "RegionPart",
          "suffix": "-side",
          "mirror": true,
          "under": true,
          "progress": "warmup",
          "moveX": 2,
          "moveY": -2,
          "moves": [
            {
              "progress": "reload",
              "x": -2,
              "y": 2,
              "rot": 0
            }
          ]
        }
      ]
    }
  ]
};
