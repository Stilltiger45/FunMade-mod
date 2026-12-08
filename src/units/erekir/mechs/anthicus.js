// Anthicus — Erekir, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/mechs/anthicus/ (имя файла = fm-anthicus.png и fm-anthicus-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "anthicus",
  "displayName": "Anthicus",
  "description": "Fires long-range homing missiles at enemy targets. Can step over most terrain.",
  "descriptionRu": "Запускает дальнобойные самонаводящиеся ракеты. Переступает большинство препятствий.",
  "sprite": "sprites/units/erekir/mechs/anthicus/fm-anthicus.png",
  "template": "ErekirUnitType",
  "type": "legs",
  "speed": 0.65,
  "drag": 0.1,
  "hitSize": 21,
  "rotateSpeed": 3,
  "health": 2700,
  "armor": 7,
  "fogRadius": 40,
  "stepShake": 0,
  "legCount": 6,
  "legLength": 18,
  "legGroupSize": 3,
  "lockLegBase": true,
  "legContinuousMove": true,
  "legExtension": -3,
  "legBaseOffset": 7,
  "legMaxLength": 1.1,
  "legMinLength": 0.2,
  "legLengthScl": 0.95,
  "legForwardScl": 0.9,
  "legMoveSpace": 1,
  "hovering": true,
  "shadowElevation": 0.2,
  "weapons": [
    {
      "name": "fm-anthicus-weapon",
      "x": 7.25,
      "y": -2.75,
      "shootY": 1.5,
      "reload": 130,
      "cooldownTime": 60,
      "smoothReloadSpeed": 0.15,
      "shootWarmupSpeed": 0.05,
      "minWarmup": 0.9,
      "rotationLimit": 70,
      "rotateSpeed": 2,
      "inaccuracy": 20,
      "shootStatus": "slow",
      "rotate": true,
      "shoot": {
        "shots": 2,
        "shotDelay": 6
      },
      "bullet": {
        "type": "BulletType",
        "speed": 0,
        "keepVelocity": false,
        "inaccuracy": 2,
        "spawnUnit": "fm-anthicus-missile",
        "shootEffect": [
          "shootBigColor",
          {
            "type": "WaveEffect",
            "colorFrom": "8ca9e8",
            "colorTo": "8ca9e8",
            "sizeTo": 15,
            "lifetime": 12,
            "strokeFrom": 3
          }
        ],
        "smokeEffect": "shootBigSmoke2"
      },
      "shootSound": "shootMissileLarge",
      "layerOffset": 0.01,
      "heatColor": "ff0000",
      "parts": [
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "mirror": true,
          "moveRot": -25,
          "under": true,
          "heatColor": "ff0000",
          "moves": [
            {
              "progress": "reload",
              "x": 1,
              "y": 0,
              "rot": 0
            }
          ]
        },
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "mirror": true,
          "moveRot": -50,
          "moveY": -2,
          "under": true,
          "heatColor": "ff0000",
          "moves": [
            {
              "progress": {
                "type": "reload",
                "operations": [
                  {
                    "op": "shorten",
                    "amount": 0.5
                  }
                ]
              },
              "x": 1,
              "y": 0,
              "rot": -15
            }
          ]
        }
      ]
    }
  ],
  "stepSound": "walkerStepSmall",
  "parts": [
    {
      "type": "RegionPart",
      "suffix": "-blade",
      "mirror": true,
      "x": 2,
      "layerOffset": -0.01,
      "heatLayerOffset": 0.005,
      "moveX": 6,
      "moveY": 8,
      "moveRot": 40,
      "heatColor": "8ca9e8",
      "progress": "warmup",
      "heatProgress": {
        "type": "time",
        "operations": [
          {
            "op": "absin",
            "scl": 7,
            "mag": 1
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-blade",
      "mirror": true,
      "x": 2,
      "layerOffset": -0.01,
      "heatLayerOffset": 0.005,
      "moveX": 7.9,
      "moveY": 4,
      "moveRot": 15,
      "heatColor": "8ca9e8",
      "progress": {
        "type": "warmup",
        "operations": [
          {
            "op": "delay",
            "amount": 0.2
          }
        ]
      },
      "heatProgress": {
        "type": "time",
        "operations": [
          {
            "op": "absin",
            "scl": 7,
            "mag": 1
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-blade",
      "mirror": true,
      "x": 2,
      "layerOffset": -0.01,
      "heatLayerOffset": 0.005,
      "moveX": 9.8,
      "moveY": 0,
      "moveRot": -10,
      "heatColor": "8ca9e8",
      "progress": {
        "type": "warmup",
        "operations": [
          {
            "op": "delay",
            "amount": 0.4
          }
        ]
      },
      "heatProgress": {
        "type": "time",
        "operations": [
          {
            "op": "absin",
            "scl": 7,
            "mag": 1
          }
        ]
      }
    }
  ]
};
