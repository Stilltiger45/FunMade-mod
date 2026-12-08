// Quell — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/quell/ (имя файла = fm-quell.png и fm-quell-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "quell",
  "displayName": "Quell",
  "description": "Fires long-range homing missiles with unstable plasma shielding at enemy targets. Suppresses enemy structure repair blocks. Only attacks ground targets.",
  "descriptionRu": "Запускает дальнобойные самонаводящиеся ракеты с нестабильной плазменной защитой и подавляет ремонтные постройки врага. Атакует только наземные цели.",
  "sprite": "sprites/units/erekir/air/quell/fm-quell.png",
  "template": "ErekirUnitType",
  "type": "payload",
  "controller": "FlyingFollowAI",
  "flying": true,
  "lowAltitude": false,
  "drag": 0.06,
  "speed": 1.1,
  "rotateSpeed": 3.2,
  "accel": 0.1,
  "health": 6000,
  "armor": 4,
  "hitSize": 36,
  "payloadCapacity": 1024,
  "targetAir": false,
  "engineSize": 4.8,
  "engineOffset": 15.25,
  "range": 361.2,
  "abilities": [
    {
      "type": "SuppressionFieldAbility",
      "reload": 480,
      "orbRadius": 5.3,
      "y": 1
    }
  ],
  "weapons": [
    {
      "name": "fm-quell-weapon",
      "x": 12.75,
      "y": 1.25,
      "rotate": true,
      "rotateSpeed": 2,
      "reload": 55,
      "recoil": 1,
      "rotationLimit": 60,
      "bullet": {
        "type": "BulletType",
        "speed": 0,
        "keepVelocity": false,
        "collidesAir": false,
        "spawnUnit": "fm-quell-missile",
        "shootEffect": "shootBig",
        "smokeEffect": "shootBigSmoke2",
        "hitColor": "6d56bf",
        "trailColor": "6d56bf",
        "trailWidth": 3,
        "trailLength": 12,
        "hitEffect": "hitBulletColor",
        "despawnEffect": "hitBulletColor"
      },
      "shootSound": "shootMissileSmall",
      "layerOffset": -0.001
    }
  ],
  "loopSound": "loopHover",
  "engines": [
    {
      "x": 15.5,
      "y": -15,
      "radius": 3.9,
      "rotation": 315
    },
    {
      "x": -15.5,
      "y": -15,
      "radius": 3.9,
      "rotation": 225
    },
    {
      "x": 18,
      "y": -7.25,
      "radius": 3,
      "rotation": 315
    },
    {
      "x": -18,
      "y": -7.25,
      "radius": 3,
      "rotation": 225
    }
  ]
};
