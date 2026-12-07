// Conquer — Erekir, ветка «tanks» (танки).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/tanks/conquer/ (имя файла = fm-conquer.png и fm-conquer-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "conquer",
  "displayName": "Conquer",
  "description": "Fires large piercing cascades of bullets at enemy targets. Significantly less affected by liquid drag.",
  "descriptionRu": "Обрушивает каскад крупных пробивающих снарядов. Заметно меньше тормозит в жидкости.",
  "template": "TankUnitType",
  "type": "tank",
  "hitSize": 46,
  "treadPullOffset": 1,
  "speed": 0.48,
  "health": 22000,
  "armor": 26,
  "crushDamage": 5,
  "rotateSpeed": 0.8,
  "floorMultiplier": 0.3,
  "immunities": [
    "burning",
    "melting"
  ],
  "crushFragile": true,
  "treadRects": [
    [
      -88.5,
      36.5,
      56,
      73
    ],
    [
      -91.5,
      -73.5,
      29,
      17
    ],
    [
      -56.5,
      -106.5,
      39,
      19
    ]
  ],
  "weapons": [
    {
      "name": "conquer-weapon",
      "reload": 100,
      "shootY": 32.5,
      "shake": 5,
      "recoil": 5,
      "rotate": true,
      "rotateSpeed": 0.6,
      "mirror": false,
      "x": 0,
      "y": -2,
      "shadow": 50,
      "shootWarmupSpeed": 0.06,
      "cooldownTime": 110,
      "minWarmup": 0.9,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "missile-large",
        "speed": 8,
        "damage": 360,
        "width": 12,
        "height": 20,
        "lifetime": 35,
        "hitSize": 6,
        "pierce": true,
        "pierceBuilding": true,
        "pierceCap": 3,
        "fragBullets": 6,
        "fragSpread": 40,
        "fragRandomSpread": 0,
        "fragBullet": {
          "type": "BasicBulletType",
          "sprite": "missile-large",
          "speed": 4,
          "damage": 60,
          "width": 12,
          "height": 11,
          "lifetime": 40,
          "hitSize": 5,
          "pierce": true,
          "pierceBuilding": true,
          "pierceCap": 2,
          "splashDamage": 65,
          "splashDamageRadius": 30,
          "drag": 0.002
        },
        "smokeEffect": "shootSmokeTitan",
        "hitColor": "feb380",
        "backColor": "feb380",
        "trailColor": "feb380",
        "frontColor": "ffffff",
        "trailWidth": 4,
        "trailLength": 9,
        "hitEffect": "massiveExplosion",
        "despawnEffect": "massiveExplosion",
        "shootEffect": {
          "type": "ExplosionEffect",
          "lifetime": 40,
          "waveStroke": 4,
          "waveColor": "feb380",
          "sparkColor": "feb380",
          "waveRad": 15,
          "smokeSize": 5,
          "smokes": 8,
          "smokeSizeBase": 0,
          "smokeColor": "feb380",
          "sparks": 8,
          "sparkRad": 40,
          "sparkLen": 4,
          "sparkStroke": 3
        }
      },
      "shootSound": "shootConquer",
      "layerOffset": 0.1,
      "heatColor": "f9350f",
      "parts": [
        {
          "type": "RegionPart",
          "suffix": "-glow",
          "color": "ff0000",
          "blending": "additive",
          "outline": false,
          "mirror": false
        },
        {
          "type": "RegionPart",
          "suffix": "-sides",
          "progress": "warmup",
          "mirror": true,
          "under": true,
          "moveX": 0.75,
          "moveY": 0.75,
          "moveRot": 82,
          "x": 9.25,
          "y": 2
        },
        {
          "type": "RegionPart",
          "suffix": "-sinks",
          "progress": "warmup",
          "mirror": true,
          "under": true,
          "heatColor": "ff1919",
          "moveX": 4.25,
          "moveY": -3.75,
          "x": 8,
          "y": -8.5
        },
        {
          "type": "RegionPart",
          "suffix": "-sinks-heat",
          "blending": "additive",
          "progress": "warmup",
          "mirror": true,
          "outline": false,
          "color": "ff000000",
          "colorTo": "ff000080",
          "moveX": 4.25,
          "moveY": -3.75,
          "x": 8,
          "y": -8.5
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "mirror": true,
          "under": true,
          "x": 2.75,
          "moveX": 3,
          "moveRot": -40,
          "layerOffset": -0.002,
          "heatColor": "ff1919",
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "delay",
                "amount": 0.6
              },
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.3
              }
            ]
          },
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.3
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          }
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "mirror": true,
          "under": true,
          "x": 2.75,
          "moveX": 3,
          "moveRot": -80,
          "layerOffset": -0.002,
          "heatColor": "ff1919",
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "delay",
                "amount": 0.3
              },
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.3
              }
            ]
          },
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.3
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          }
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "mirror": true,
          "under": true,
          "x": 2.75,
          "moveX": 3,
          "moveRot": -120,
          "layerOffset": -0.002,
          "heatColor": "ff1919",
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "delay",
                "amount": 0
              },
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.3
              }
            ]
          },
          "heatProgress": {
            "type": "heat",
            "operations": [
              {
                "op": "add",
                "amount": 0.3
              },
              {
                "op": "min",
                "other": "warmup"
              }
            ]
          }
        }
      ]
    }
  ],
  "parts": [
    {
      "type": "RegionPart",
      "suffix": "-glow",
      "color": "ff0000",
      "blending": "additive",
      "layer": -1,
      "outline": false
    }
  ]
};
