// Elude — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/elude/ (имя файла = fm-elude.png и fm-elude-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "elude",
  "displayName": "Elude",
  "description": "Fires pairs of homing bullets at enemy targets. Can float over bodies of liquid.",
  "descriptionRu": "Стреляет парами самонаводящихся пуль. Может парить над жидкостью.",
  "sprite": "sprites/units/erekir/air/elude/fm-elude.png",
  "template": "ErekirUnitType",
  "type": "hover",
  "hovering": true,
  "canDrown": false,
  "shadowElevation": 0.1,
  "drag": 0.07,
  "speed": 1.8,
  "rotateSpeed": 5,
  "accel": 0.09,
  "health": 600,
  "armor": 1,
  "hitSize": 11,
  "engineOffset": 7,
  "engineSize": 2,
  "itemCapacity": 0,
  "useEngineElevation": false,
  "abilities": [
    {
      "type": "MoveEffectAbility",
      "x": 0,
      "y": -7,
      "color": "6d56bf",
      "effect": "missileTrailShort",
      "interval": 4,
      "teamColor": true,
      "display": false
    }
  ],
  "weapons": [
    {
      "name": "fm-elude-weapon",
      "y": -2,
      "x": 4,
      "top": true,
      "mirror": true,
      "reload": 40,
      "baseRotation": -35,
      "shootCone": 360,
      "shoot": {
        "type": "ShootSpread",
        "shots": 2,
        "spread": 11
      },
      "bullet": {
        "type": "BasicBulletType",
        "speed": 5,
        "damage": 16,
        "homingPower": 0.19,
        "homingDelay": 4,
        "width": 7,
        "height": 12,
        "lifetime": 30,
        "shootEffect": "sparkShoot",
        "smokeEffect": "shootBigSmoke",
        "hitColor": "a393fe",
        "backColor": "a393fe",
        "trailColor": "a393fe",
        "frontColor": "ffffff",
        "trailWidth": 1.5,
        "trailLength": 5,
        "hitEffect": "hitBulletColor",
        "despawnEffect": "hitBulletColor"
      },
      "shootSound": "shootElude"
    }
  ],
  "moveSound": "loopExtract",
  "parts": [
    {
      "type": "HoverPart",
      "x": 3.9,
      "y": -3,
      "mirror": true,
      "radius": 6,
      "phase": 90,
      "stroke": 2,
      "layerOffset": -0.001,
      "color": "bf92f9"
    },
    {
      "type": "HoverPart",
      "x": 3.9,
      "y": 3,
      "mirror": true,
      "radius": 6,
      "phase": 90,
      "stroke": 2,
      "layerOffset": -0.001,
      "color": "bf92f9"
    }
  ]
};
