// Aegires — Serpulo, ветка «naval-support» (корабли поддержки).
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
  "id": "aegires",
  "displayName": "Aegires",
  "description": "Shocks all enemy units and structures that enter its energy field. Repairs all allies.",
  "descriptionRu": "Оглушает все вражеские единицы и постройки, которые попадают в его энергетическое поле. Ремонтирует всех союзников.",
  "sprite": "sprites/units/serpulo/naval-support/aegires/fm-aegires.png",
  "type": "naval",
  "health": 12000,
  "armor": 12,
  "speed": 0.7,
  "drag": 0.17,
  "hitSize": 44,
  "accel": 0.2,
  "rotateSpeed": 1.4,
  "faceTarget": false,
  "moveSoundVolume": 1,
  "moveSound": "shipMoveBig",
  "moveSoundPitchMin": 0.95,
  "moveSoundPitchMax": 0.95,
  "clipSize": 250,
  "trailLength": 50,
  "waveTrailX": 18,
  "waveTrailY": -17,
  "trailScl": 3.2,
  "buildSpeed": 3,
  "rotateToBuilding": false,
  "range": 180,
  "maxRange": 180,
  "abilities": [
    {
      "type": "EnergyFieldAbility",
      "damage": 40,
      "reload": 65,
      "range": 180,
      "statusDuration": 360,
      "maxTargets": 25,
      "healPercent": 1.5,
      "sameTypeHealMult": 0.5
    }
  ],
  "weapons": [
    {
      "type": "PointDefenseWeapon",
      "name": "fm-point-defense-mount",
      "x": 12.5,
      "y": -18,
      "reload": 4,
      "targetInterval": 8,
      "targetSwitchInterval": 8,
      "bullet": {
        "type": "BulletType",
        "shootEffect": "sparkShoot",
        "hitEffect": "pointHit",
        "maxRange": 180,
        "damage": 30
      }
    },
    {
      "type": "PointDefenseWeapon",
      "name": "fm-point-defense-mount",
      "x": 12.5,
      "y": 14,
      "reload": 4,
      "targetInterval": 8,
      "targetSwitchInterval": 8,
      "bullet": {
        "type": "BulletType",
        "shootEffect": "sparkShoot",
        "hitEffect": "pointHit",
        "maxRange": 180,
        "damage": 30
      }
    }
  ]
};
