// Sei — Serpulo, ветка «naval» (боевые корабли).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu, sprite) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/,
// sprite — прямой путь к текстуре юнита внутри мода.
//
// Текстуры оружия: sprites/units/weapons/fm-*.png (поле name = имя файла без .png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "sei",
  "displayName": "Sei",
  "description": "Fires a barrage of missiles and armor-piercing bullets at enemy targets.",
  "descriptionRu": "Стреляет залпами ракет и бронебойных пуль по врагам.",
  "sprite": "sprites/units/serpulo/naval/sei/fm-sei.png",
  "type": "naval",
  "health": 11000,
  "armor": 12,
  "speed": 0.73,
  "drag": 0.17,
  "hitSize": 39,
  "accel": 0.2,
  "rotateSpeed": 1.3,
  "faceTarget": false,
  "moveSoundVolume": 1,
  "moveSound": "shipMoveBig",
  "moveSoundPitchMin": 0.95,
  "moveSoundPitchMax": 0.95,
  "trailLength": 50,
  "waveTrailX": 18,
  "waveTrailY": -21,
  "trailScl": 3,
  "weapons": [
    {
      "name": "fm-sei-launcher",
      "x": 0,
      "y": 0,
      "rotate": true,
      "rotateSpeed": 4,
      "mirror": false,
      "shadow": 20,
      "shootY": 4.5,
      "recoil": 4,
      "reload": 45,
      "velocityRnd": 0.4,
      "inaccuracy": 7,
      "ejectEffect": "none",
      "shake": 1,
      "shootSound": "shootMissileLong",
      "shoot": {
        "type": "ShootAlternate",
        "shots": 6,
        "shotDelay": 1.5,
        "spread": 4,
        "barrels": 3
      },
      "bullet": {
        "type": "MissileBulletType",
        "sprite": "missile",
        "speed": 4.2,
        "damage": 42,
        "homingPower": 0.12,
        "width": 8,
        "height": 8,
        "shrinkX": 0,
        "shrinkY": 0,
        "drag": -0.003,
        "homingRange": 80,
        "keepVelocity": false,
        "splashDamageRadius": 35,
        "splashDamage": 45,
        "lifetime": 62,
        "trailColor": "f9c27a",
        "backColor": "f9c27a",
        "frontColor": "fff8e8",
        "hitEffect": "blastExplosion",
        "despawnEffect": "blastExplosion",
        "weaveScale": 8,
        "weaveMag": 2
      }
    },
    {
      "name": "fm-large-bullet-mount",
      "reload": 60,
      "cooldownTime": 90,
      "x": 17.5,
      "y": -16.5,
      "rotateSpeed": 4,
      "rotate": true,
      "shootY": 7,
      "shake": 2,
      "recoil": 3,
      "shadow": 12,
      "ejectEffect": "casing3",
      "shootSound": "shootSpectre",
      "shoot": {
        "shots": 3,
        "shotDelay": 4
      },
      "inaccuracy": 1,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 7,
        "damage": 57,
        "width": 13,
        "height": 19,
        "shootEffect": "shootBig",
        "lifetime": 35
      }
    }
  ]
};
