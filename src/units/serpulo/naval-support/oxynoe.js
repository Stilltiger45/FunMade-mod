// Oxynoe — Serpulo, ветка «naval-support» (корабли поддержки).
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
  "id": "oxynoe",
  "displayName": "Oxynoe",
  "description": "Fires structure-repairing streams of flame at enemy targets. Targets enemy projectiles with a point defense turret.",
  "descriptionRu": "Стреляет потоками пламени, которые восстанавливают союзные постройки и наносят урон врагам. Разрушает ближайшие вражеские снаряды с помощью турели точечной защиты.",
  "sprite": "sprites/units/serpulo/naval-support/oxynoe/fm-oxynoe.png",
  "type": "naval",
  "health": 560,
  "speed": 0.83,
  "drag": 0.14,
  "hitSize": 14,
  "armor": 4,
  "accel": 0.4,
  "rotateSpeed": 4,
  "faceTarget": false,
  "moveSoundVolume": 0.55,
  "moveSoundPitchMin": 0.9,
  "moveSoundPitchMax": 0.9,
  "moveSound": "shipMove",
  "trailLength": 22,
  "waveTrailX": 5.5,
  "waveTrailY": -4,
  "trailScl": 1.9,
  "abilities": [
    {
      "type": "StatusFieldAbility",
      "effect": "overclock",
      "duration": 360,
      "reload": 360,
      "range": 60
    }
  ],
  "buildSpeed": 2,
  "rotateToBuilding": false,
  "weapons": [
    {
      "name": "fm-plasma-mount-weapon",
      "reload": 5,
      "x": 4.5,
      "y": 6.5,
      "rotate": true,
      "rotateSpeed": 5,
      "inaccuracy": 10,
      "ejectEffect": "casing1",
      "shootSound": "shootFlamePlasma",
      "shootSoundVolume": 0.9,
      "shootCone": 30,
      "bullet": {
        "type": "BulletType",
        "speed": 3.4,
        "damage": 23,
        "healPercent": 1.5,
        "collidesTeam": true,
        "ammoMultiplier": 3,
        "hitSize": 7,
        "lifetime": 18,
        "pierce": true,
        "collidesAir": false,
        "statusDuration": 240,
        "hitEffect": "hitFlamePlasma",
        "despawnEffect": "none",
        "status": "burning",
        "keepVelocity": false,
        "hittable": false,
        "shootEffect": "none"
      }
    },
    {
      "type": "PointDefenseWeapon",
      "name": "fm-point-defense-mount",
      "mirror": false,
      "x": 0,
      "y": 1,
      "reload": 9,
      "targetInterval": 10,
      "targetSwitchInterval": 15,
      "bullet": {
        "type": "BulletType",
        "shootEffect": "sparkShoot",
        "hitEffect": "pointHit",
        "maxRange": 100,
        "damage": 17
      }
    }
  ]
};
