// Risso — Serpulo, ветка «naval» (боевые корабли).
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
  "id": "risso",
  "displayName": "Risso",
  "description": "Fires a barrage of missiles and bullets at enemy targets.",
  "descriptionRu": "Стреляет залпами ракет и пуль по всем врагам поблизости.",
  "sprite": "sprites/units/serpulo/naval/risso/fm-risso.png",
  "type": "naval",
  "speed": 1.1,
  "drag": 0.13,
  "hitSize": 10,
  "health": 280,
  "armor": 2,
  "accel": 0.4,
  "rotateSpeed": 3.3,
  "faceTarget": false,
  "trailLength": 20,
  "waveTrailX": 4,
  "trailScl": 1.3,
  "moveSoundVolume": 0.4,
  "moveSound": "shipMove",
  "weapons": [
    {
      "name": "fm-mount-weapon",
      "reload": 13,
      "x": 4,
      "shootY": 4,
      "y": 1.5,
      "rotate": true,
      "ejectEffect": "casing1",
      "bullet": {
        "type": "BasicBulletType",
        "speed": 2.5,
        "damage": 9,
        "width": 7,
        "height": 9,
        "lifetime": 60,
        "ammoMultiplier": 2
      }
    },
    {
      "name": "fm-missiles-mount",
      "mirror": false,
      "reload": 25,
      "x": 0,
      "y": -5,
      "rotate": true,
      "ejectEffect": "casing1",
      "shootSound": "shootMissileShort",
      "bullet": {
        "type": "MissileBulletType",
        "sprite": "missile",
        "speed": 2.7,
        "damage": 12,
        "keepVelocity": true,
        "width": 8,
        "height": 8,
        "shrinkY": 0,
        "drag": -0.003,
        "homingRange": 60,
        "splashDamageRadius": 25,
        "splashDamage": 10,
        "lifetime": 65,
        "trailColor": "808080",
        "backColor": "f9c27a",
        "frontColor": "fff8e8",
        "hitEffect": "blastExplosion",
        "despawnEffect": "blastExplosion",
        "weaveScale": 8,
        "weaveMag": 2
      }
    }
  ]
};
