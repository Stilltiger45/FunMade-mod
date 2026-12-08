// Retusa — Serpulo, ветка «naval-support» (корабли поддержки).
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
  "id": "retusa",
  "displayName": "Retusa",
  "description": "Fires homing torpedoes at enemy targets. Repairs allied units.",
  "descriptionRu": "Запускает самонаводящиеся торпеды в ближайших противников. Ремонтирует союзные единицы.",
  "sprite": "sprites/units/serpulo/naval-support/retusa/fm-retusa.png",
  "type": "naval",
  "speed": 0.9,
  "drag": 0.14,
  "hitSize": 11,
  "health": 270,
  "accel": 0.4,
  "rotateSpeed": 5,
  "trailLength": 20,
  "waveTrailX": 5,
  "trailScl": 1.3,
  "faceTarget": false,
  "range": 100,
  "armor": 3,
  "moveSoundVolume": 0.4,
  "moveSound": "shipMove",
  "buildSpeed": 1.5,
  "rotateToBuilding": false,
  "weapons": [
    {
      "type": "RepairBeamWeapon",
      "name": "fm-repair-beam-weapon-center",
      "x": 0,
      "y": -5.5,
      "shootY": 6,
      "beamWidth": 0.8,
      "mirror": false,
      "repairSpeed": 0.75,
      "bullet": {
        "type": "BulletType",
        "maxRange": 120
      }
    },
    {
      "name": "fm-retusa-weapon",
      "shootSound": "shootLaser",
      "reload": 22,
      "x": 4.5,
      "y": -3.5,
      "rotateSpeed": 5,
      "mirror": true,
      "rotate": true,
      "bullet": {
        "type": "LaserBoltBulletType",
        "speed": 5.2,
        "damage": 12,
        "lifetime": 30,
        "healPercent": 5.5,
        "collidesTeam": true,
        "backColor": "98ffa9",
        "frontColor": "ffffff"
      }
    },
    {
      "mirror": false,
      "rotate": true,
      "reload": 90,
      "x": 0,
      "y": 0,
      "shootX": 0,
      "shootY": 0,
      "shootSound": "shootRetusa",
      "rotateSpeed": 180,
      "shootSoundVolume": 0.9,
      "ignoreRotation": true,
      "shoot": {
        "shots": 3,
        "shotDelay": 7
      },
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "mine-bullet",
        "speed": 0.7,
        "damage": 0,
        "width": 8,
        "height": 8,
        "shootEffect": "none",
        "smokeEffect": "none",
        "maxRange": 50,
        "healPercent": 4,
        "backColor": "98ffa9",
        "frontColor": "ffffff",
        "mixColorTo": "ffffff",
        "hitSound": "explosionPlasmaSmall",
        "underwater": true,
        "hitSize": 22,
        "collidesAir": false,
        "lifetime": 87,
        "hitEffect": [
          "blastExplosion",
          "greenCloud"
        ],
        "keepVelocity": false,
        "shrinkX": 0,
        "shrinkY": 0,
        "inaccuracy": 2,
        "weaveMag": 5,
        "weaveScale": 4,
        "drag": -0.017,
        "homingPower": 0.05,
        "collideFloor": true,
        "trailColor": "98ffa9",
        "trailWidth": 3,
        "trailLength": 8,
        "splashDamage": 40,
        "splashDamageRadius": 32
      }
    }
  ]
};
