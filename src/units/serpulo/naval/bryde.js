// Bryde — Serpulo, ветка «naval» (боевые корабли).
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
  "id": "bryde",
  "displayName": "Bryde",
  "description": "Fires long-range artillery shells and missiles at enemy targets.",
  "descriptionRu": "Стреляет дальнобойными артиллерийскими снарядами и ракетами по врагам.",
  "sprite": "sprites/units/serpulo/naval/bryde/fm-bryde.png",
  "type": "naval",
  "health": 910,
  "speed": 0.85,
  "accel": 0.2,
  "rotateSpeed": 1.8,
  "drag": 0.17,
  "hitSize": 20,
  "armor": 7,
  "faceTarget": false,
  "moveSoundVolume": 0.7,
  "moveSoundPitchMin": 0.77,
  "moveSoundPitchMax": 0.77,
  "moveSound": "shipMove",
  "trailLength": 22,
  "waveTrailX": 7,
  "waveTrailY": -9,
  "trailScl": 1.5,
  "abilities": [
    {
      "type": "ShieldRegenFieldAbility",
      "amount": 20,
      "max": 40,
      "reload": 240,
      "range": 60
    }
  ],
  "weapons": [
    {
      "name": "fm-large-artillery",
      "reload": 65,
      "mirror": false,
      "x": 0,
      "y": -3.5,
      "rotateSpeed": 1.7,
      "rotate": true,
      "shootY": 7,
      "shake": 5,
      "recoil": 4,
      "shadow": 12,
      "inaccuracy": 3,
      "ejectEffect": "casing3",
      "shootSound": "shootArtillery",
      "bullet": {
        "type": "ArtilleryBulletType",
        "speed": 3.2,
        "damage": 15,
        "trailMult": 0.8,
        "hitEffect": "massiveExplosion",
        "knockback": 1.5,
        "lifetime": 84,
        "height": 15.5,
        "width": 15,
        "collidesTiles": false,
        "splashDamageRadius": 40,
        "splashDamage": 70,
        "backColor": "e58956",
        "frontColor": "ffd2ae",
        "trailEffect": "artilleryTrail",
        "trailSize": 6,
        "hitShake": 4,
        "shootEffect": "shootBig2",
        "status": "blasted",
        "statusDuration": 60
      }
    },
    {
      "name": "fm-missiles-mount",
      "reload": 20,
      "x": 8.5,
      "y": -9,
      "shadow": 6,
      "rotateSpeed": 4,
      "rotate": true,
      "shoot": {
        "shots": 2,
        "shotDelay": 3
      },
      "inaccuracy": 5,
      "velocityRnd": 0.1,
      "shootSound": "shootMissileShort",
      "ejectEffect": "none",
      "bullet": {
        "type": "MissileBulletType",
        "sprite": "missile",
        "speed": 2.7,
        "damage": 12,
        "width": 8,
        "height": 8,
        "shrinkY": 0,
        "drag": -0.003,
        "homingRange": 60,
        "keepVelocity": false,
        "splashDamageRadius": 25,
        "splashDamage": 10,
        "lifetime": 70,
        "trailColor": "808080",
        "backColor": "f9c27a",
        "frontColor": "fff8e8",
        "hitEffect": "blastExplosion",
        "despawnEffect": "blastExplosion",
        "weaveScale": 8,
        "weaveMag": 1
      }
    }
  ]
};
