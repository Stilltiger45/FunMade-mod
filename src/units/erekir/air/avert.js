// Avert — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/avert/ (имя файла = fm-avert.png и fm-avert-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "avert",
  "displayName": "Avert",
  "description": "Fires twisting pairs of bullets at enemy targets.",
  "descriptionRu": "Стреляет закрученными парами пуль по вражеским целям.",
  "sprite": "sprites/units/erekir/air/avert/fm-avert.png",
  "template": "ErekirUnitType",
  "type": "flying",
  "flying": true,
  "lowAltitude": false,
  "drag": 0.08,
  "speed": 2,
  "rotateSpeed": 8,
  "accel": 0.09,
  "health": 1100,
  "armor": 3,
  "hitSize": 12,
  "engineSize": 0,
  "fogRadius": 25,
  "itemCapacity": 0,
  "weapons": [
    {
      "name": "fm-avert-weapon",
      "reload": 35,
      "x": 0,
      "y": 6.5,
      "shootY": 5,
      "recoil": 1,
      "top": false,
      "rotate": false,
      "mirror": false,
      "shoot": {
        "type": "ShootHelix"
      },
      "bullet": {
        "type": "BasicBulletType",
        "speed": 5,
        "damage": 29.33,
        "width": 7,
        "height": 12,
        "lifetime": 18,
        "buildingDamageMultiplier": 0.6,
        "blockArmorMultiplier": 0.5,
        "fragOnDespawn": false,
        "fragBullets": 2,
        "fragBullet": {
          "type": "BasicBulletType",
          "speed": 3,
          "damage": 10,
          "width": 5,
          "height": 8,
          "lifetime": 14,
          "fragVelocityMax": 1,
          "fragVelocityMin": 0.7,
          "hitColor": "a393fe",
          "backColor": "a393fe",
          "trailColor": "a393fe",
          "frontColor": "ffffff",
          "trailWidth": 1.2,
          "trailLength": 4,
          "hitEffect": "hitBulletColor",
          "despawnEffect": "hitBulletColor"
        },
        "shootEffect": "sparkShoot",
        "smokeEffect": "shootBigSmoke",
        "hitColor": "a393fe",
        "backColor": "a393fe",
        "trailColor": "a393fe",
        "frontColor": "ffffff",
        "trailWidth": 1.5,
        "trailLength": 5,
        "hitEffect": [
          "hitSquaresColor",
          "squareWaveEffect"
        ],
        "despawnEffect": [
          "hitSquaresColor",
          "squareWaveEffect"
        ]
      },
      "shootSound": "shootAvert",
      "layerOffset": -0.01
    }
  ],
  "engines": [
    {
      "x": 8.75,
      "y": -9.5,
      "radius": 3,
      "rotation": 315
    },
    {
      "x": -8.75,
      "y": -9.5,
      "radius": 3,
      "rotation": 225
    },
    {
      "x": 9.75,
      "y": -4,
      "radius": 3,
      "rotation": 315
    },
    {
      "x": -9.75,
      "y": -4,
      "radius": 3,
      "rotation": 225
    }
  ]
};
