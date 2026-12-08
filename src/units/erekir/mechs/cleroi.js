// Cleroi — Erekir, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/mechs/cleroi/ (имя файла = fm-cleroi.png и fm-cleroi-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "cleroi",
  "displayName": "Cleroi",
  "description": "Fires dual shells at enemy targets. Targets enemy projectiles with point defense turrets. Can step over most terrain.",
  "descriptionRu": "Стреляет парными снарядами и сбивает вражеские снаряды точечной обороной. Переступает большинство препятствий.",
  "sprite": "sprites/units/erekir/mechs/cleroi/fm-cleroi.png",
  "template": "ErekirUnitType",
  "type": "legs",
  "speed": 0.6,
  "drag": 0.1,
  "hitSize": 14,
  "rotateSpeed": 3,
  "health": 1100,
  "armor": 5,
  "stepShake": 0,
  "legCount": 4,
  "legLength": 14,
  "lockLegBase": true,
  "legContinuousMove": true,
  "legExtension": -3,
  "legBaseOffset": 5,
  "legMaxLength": 1.1,
  "legMinLength": 0.2,
  "legLengthScl": 0.95,
  "legForwardScl": 0.7,
  "legMoveSpace": 1,
  "hovering": true,
  "shadowElevation": 0.2,
  "weapons": [
    {
      "name": "fm-cleroi-weapon",
      "x": 3.5,
      "y": 8.25,
      "reload": 33,
      "alternate": false,
      "cooldownTime": 25,
      "smoothReloadSpeed": 0.15,
      "recoil": 2,
      "shake": 1,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 3.5,
        "damage": 30,
        "width": 7.5,
        "height": 10,
        "lifetime": 40,
        "splashDamage": 43,
        "splashDamageRadius": 30,
        "ammoMultiplier": 2,
        "backColor": "8ca9e8",
        "trailColor": "8ca9e8",
        "hitColor": "8ca9e8",
        "frontColor": "ffffff",
        "trailWidth": 2,
        "trailLength": 4,
        "trailEffect": "missileTrail",
        "despawnSound": "explosionCleroi",
        "hitEffect": [
          "hitBulletColor",
          {
            "type": "WaveEffect",
            "colorFrom": "8ca9e8",
            "colorTo": "8ca9e8",
            // в оригинале: sizeTo = splashDamageRadius + 3 (30 + 3); без поля
            // WaveEffect берёт дефолт 100 — волна выглядела огромной
            "sizeTo": 33,
            "lifetime": 9,
            "strokeFrom": 3
          }
        ],
        "despawnEffect": [
          "hitBulletColor",
          {
            "type": "WaveEffect",
            "colorFrom": "8ca9e8",
            "colorTo": "8ca9e8",
            // в оригинале: sizeTo = splashDamageRadius + 3 (30 + 3); без поля
            // WaveEffect берёт дефолт 100 — волна выглядела огромной
            "sizeTo": 33,
            "lifetime": 9,
            "strokeFrom": 3
          }
        ],
        "shootEffect": "shootBigColor",
        "smokeEffect": "shootSmokeSquare"
      },
      "shootSound": "shootCleroi",
      "layerOffset": -0.002,
      "heatColor": "ff0000"
    },
    {
      "name": "fm-cleroi-point-defense",
      "type": "PointDefenseWeapon",
      "x": 4,
      "y": -5,
      "reload": 9,
      "targetInterval": 9,
      "targetSwitchInterval": 12,
      "recoil": 0.5,
      "bullet": {
        "type": "BulletType",
        "maxRange": 100,
        "damage": 38,
        "shootSound": "shootLaser",
        "shootEffect": "sparkShoot",
        "hitEffect": "pointHit"
      }
    }
  ],
  "stepSound": "walkerStepSmall",
  "parts": [
    {
      "type": "RegionPart",
      "suffix": "-spine",
      "mirror": true,
      "layerOffset": -0.001,
      "y": 5.25,
      "moveX": 5.25,
      "moveRot": 10,
      "progress": {
        "type": "reload",
        "operations": [
          {
            "op": "inv"
          },
          {
            "op": "mul",
            "amount": 1.3
          },
          {
            "op": "add",
            "amount": 0.1
          },
          {
            "op": "sustain",
            "offset": 0,
            "grow": 0.14,
            "sustain": 0.14
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-spine",
      "mirror": true,
      "layerOffset": -0.001,
      "y": 2.4375,
      "moveX": 5.875,
      "moveRot": -4,
      "progress": {
        "type": "reload",
        "operations": [
          {
            "op": "inv"
          },
          {
            "op": "mul",
            "amount": 1.3
          },
          {
            "op": "add",
            "amount": 0.1
          },
          {
            "op": "sustain",
            "offset": 0.085,
            "grow": 0.14,
            "sustain": 0.14
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-spine",
      "mirror": true,
      "layerOffset": -0.001,
      "y": -0.375,
      "moveX": 6.5,
      "moveRot": -18,
      "progress": {
        "type": "reload",
        "operations": [
          {
            "op": "inv"
          },
          {
            "op": "mul",
            "amount": 1.3
          },
          {
            "op": "add",
            "amount": 0.1
          },
          {
            "op": "sustain",
            "offset": 0.17,
            "grow": 0.14,
            "sustain": 0.14
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-spine",
      "mirror": true,
      "layerOffset": -0.001,
      "y": -3.1875,
      "moveX": 5.875,
      "moveRot": -32,
      "progress": {
        "type": "reload",
        "operations": [
          {
            "op": "inv"
          },
          {
            "op": "mul",
            "amount": 1.3
          },
          {
            "op": "add",
            "amount": 0.1
          },
          {
            "op": "sustain",
            "offset": 0.255,
            "grow": 0.14,
            "sustain": 0.14
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-spine",
      "mirror": true,
      "layerOffset": -0.001,
      "y": -6,
      "moveX": 5.25,
      "moveRot": -46,
      "progress": {
        "type": "reload",
        "operations": [
          {
            "op": "inv"
          },
          {
            "op": "mul",
            "amount": 1.3
          },
          {
            "op": "add",
            "amount": 0.1
          },
          {
            "op": "sustain",
            "offset": 0.34,
            "grow": 0.14,
            "sustain": 0.14
          }
        ]
      }
    }
  ]
};
