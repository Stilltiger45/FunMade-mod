// Corvus — Serpulo, ветка «healers» (мехи-хилиры).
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
  "id": "corvus",
  "displayName": "Corvus",
  "description": "Fires a massive laser blast that damages enemy targets and repairs allied structures. Can step over most terrain.",
  "descriptionRu": "Стреляет массивным лазерным зарядом, который повреждает врагов и ремонтирует союзные постройки. Может переступать через большую часть местности.",
  "sprite": "sprites/units/serpulo/healers/corvus/fm-corvus.png",
  "type": "legs",
  "hitSize": 29,
  "health": 18000,
  "armor": 14,
  "stepShake": 1.5,
  "rotateSpeed": 1.5,
  "drownTimeMultiplier": 1.6,
  "stepSound": "walkerStep",
  "stepSoundVolume": 1.1,
  "stepSoundPitch": 0.9,
  "legCount": 4,
  "legLength": 14,
  "legBaseOffset": 11,
  "legMoveSpace": 1.5,
  "legForwardScl": 0.58,
  "hovering": true,
  "shadowElevation": 0.2,
  "speed": 0.3,
  "drawShields": false,
  "weapons": [
    {
      "name": "fm-corvus-weapon",
      "shootSound": "shootCorvus",
      "chargeSound": "chargeCorvus",
      "soundPitchMin": 1,
      "top": false,
      "mirror": false,
      "shake": 14,
      "shootY": 5,
      "x": 0,
      "y": 0,
      "reload": 350,
      "recoil": 0,
      "cooldownTime": 350,
      "shootStatusDuration": 120,
      "shootStatus": "unmoving",
      "shoot": {
        "firstShotDelay": 80
      },
      "parentizeEffects": true,
      "bullet": {
        "type": "LaserBulletType",
        "length": 460,
        "damage": 560,
        "width": 75,
        "lifetime": 65,
        "lightningSpacing": 35,
        "lightningLength": 5,
        "lightningDelay": 1.1,
        "lightningLengthRand": 15,
        "lightningDamage": 50,
        "lightningAngleRand": 40,
        "largeHit": true,
        "lightColor": "98ffa9",
        "lightningColor": "98ffa9",
        "chargeEffect": "greenLaserCharge",
        "healPercent": 25,
        "collidesTeam": true,
        "sideAngle": 15,
        "sideWidth": 0,
        "sideLength": 0,
        "colors": [
          "98ffa966",
          "98ffa9",
          "ffffff"
        ]
      }
    }
  ]
};
