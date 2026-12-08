// Disrupt — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/disrupt/ (имя файла = fm-disrupt.png и fm-disrupt-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "disrupt",
  "displayName": "Disrupt",
  "description": "Fires long-range homing suppression missiles at enemy targets. Suppresses enemy structure repair blocks. Only attacks ground targets.",
  "descriptionRu": "Запускает дальнобойные самонаводящиеся ракеты подавления. Блокирует ремонт вражеских построек. Атакует только наземные цели.",
  "sprite": "sprites/units/erekir/air/disrupt/fm-disrupt.png",
  "template": "ErekirUnitType",
  "type": "payload",
  "controller": "FlyingFollowAI",
  "flying": true,
  "lowAltitude": false,
  "drag": 0.07,
  "speed": 1,
  "rotateSpeed": 2,
  "accel": 0.1,
  "health": 12000,
  "armor": 9,
  "hitSize": 46,
  "payloadCapacity": 2304,
  "targetAir": false,
  "engineSize": 6,
  "engineOffset": 25.25,
  "abilities": [
    {
      "type": "SuppressionFieldAbility",
      "reload": 900,
      "range": 320,
      "orbRadius": 5,
      "particleSize": 3,
      "y": 10,
      "particles": 10
    },
    {
      "type": "SuppressionFieldAbility",
      "orbRadius": 5,
      "particleSize": 3,
      "x": -10.75,
      "y": -8,
      "particles": 10,
      "active": false
    },
    {
      "type": "SuppressionFieldAbility",
      "orbRadius": 5,
      "particleSize": 3,
      "x": 10.75,
      "y": -8,
      "particles": 10,
      "active": false
    }
  ],
  "weapons": [
    {
      "name": "fm-disrupt-weapon",
      "x": 19.5,
      "y": -2.5,
      "mirror": true,
      "rotate": true,
      "rotateSpeed": 0.4,
      "reload": 70,
      "recoil": 1,
      "rotationLimit": 22,
      "minWarmup": 0.95,
      "shootWarmupSpeed": 0.1,
      "shootY": 2,
      "shootCone": 40,
      "shoot": {
        "shots": 3,
        "shotDelay": 5
      },
      "inaccuracy": 28,
      "bullet": {
        "type": "BulletType",
        "speed": 0,
        "keepVelocity": false,
        "collidesAir": false,
        "spawnUnit": "fm-disrupt-missile",
        "shootEffect": "sparkShoot",
        "smokeEffect": "shootSmokeTitan",
        "hitColor": "a393fe"
      },
      "shootSound": "shootMissileLarge",
      "layerOffset": -20,
      "parts": [
        {
          "type": "RegionPart",
          "suffix": "-blade",
          "mirror": true,
          "under": true,
          "x": 1.25,
          "y": 0,
          "moveRot": -33,
          "moveY": -1,
          "moveX": -1,
          "heatColor": "9c50ff",
          "progress": {
            "type": "warmup",
            "operations": [
              {
                "op": "blend",
                "other": "reload",
                "amount": 0.15
              }
            ]
          },
          "heatProgress": "warmup"
        }
      ]
    }
  ],
  "loopSound": "loopHover",
  "engines": [
    {
      "x": 23.75,
      "y": -14,
      "radius": 5,
      "rotation": 330
    },
    {
      "x": -23.75,
      "y": -14,
      "radius": 5,
      "rotation": 210
    },
    {
      "x": 22.25,
      "y": -23.75,
      "radius": 4,
      "rotation": 315
    },
    {
      "x": -22.25,
      "y": -23.75,
      "radius": 4,
      "rotation": 225
    }
  ]
};
