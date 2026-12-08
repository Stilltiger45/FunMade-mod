// Arkyid — Serpulo, ветка «legs» (паукообразные).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/legs/arkyid/ (имя файла = fm-arkyid.png и fm-arkyid-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "arkyid",
  "displayName": "Arkyid",
  "description": "Fires large sapping laser beams at enemy targets, repairing itself in the process. Can step over most terrain.",
  "descriptionRu": "Бьёт мощными ослабляющими лазерами и попутно лечится. Переступает большинство препятствий.",
  "sprite": "sprites/units/serpulo/legs/arkyid/fm-arkyid.png",
  "type": "legs",
  "drag": 0.1,
  "speed": 0.62,
  "hitSize": 23,
  "health": 8000,
  "armor": 14,
  "rotateSpeed": 2.7,
  "legCount": 6,
  "legMoveSpace": 1,
  "legPairOffset": 3,
  "legLength": 30,
  "legExtension": -15,
  "legBaseOffset": 10,
  "stepShake": 1,
  "legLengthScl": 0.96,
  "rippleScale": 2,
  "legSpeed": 0.2,
  "legSplashDamage": 32,
  "legSplashRange": 30,
  "hovering": true,
  "shadowElevation": 0.65,
  "weapons": [
    {
      "name": "fm-spiroct-weapon",
      "reload": 9,
      "x": 4,
      "y": 8,
      "rotate": true,
      "bullet": {
        "type": "SapBulletType",
        "sapStrength": 0.85,
        "length": 55,
        "damage": 40,
        "width": 0.55,
        "lifetime": 30,
        "knockback": -1,
        "color": "bf92f9",
        "hitColor": "bf92f9",
        "shootEffect": "shootSmall",
        "despawnEffect": "none"
      },
      "shootSound": "shootSap"
    },
    {
      "name": "fm-spiroct-weapon",
      "reload": 14,
      "x": 9,
      "y": 6,
      "rotate": true,
      "bullet": {
        "type": "SapBulletType",
        "sapStrength": 0.85,
        "length": 55,
        "damage": 40,
        "width": 0.55,
        "lifetime": 30,
        "knockback": -1,
        "color": "bf92f9",
        "hitColor": "bf92f9",
        "shootEffect": "shootSmall",
        "despawnEffect": "none"
      },
      "shootSound": "shootSap"
    },
    {
      "name": "fm-spiroct-weapon",
      "reload": 22,
      "x": 14,
      "y": 0,
      "rotate": true,
      "bullet": {
        "type": "SapBulletType",
        "sapStrength": 0.85,
        "length": 55,
        "damage": 40,
        "width": 0.55,
        "lifetime": 30,
        "knockback": -1,
        "color": "bf92f9",
        "hitColor": "bf92f9",
        "shootEffect": "shootSmall",
        "despawnEffect": "none"
      },
      "shootSound": "shootSap"
    },
    {
      "name": "fm-large-purple-mount",
      "y": -7,
      "x": 9,
      "shootY": 7,
      "reload": 45,
      "shake": 3,
      "rotateSpeed": 2,
      "rotate": true,
      "shadow": 8,
      "recoil": 3,
      "bullet": {
        "type": "ArtilleryBulletType",
        "speed": 2,
        "damage": 12,
        "lifetime": 70,
        "width": 19,
        "height": 19,
        "collidesTiles": true,
        "ammoMultiplier": 4,
        "splashDamageRadius": 70,
        "splashDamage": 65,
        "knockback": 0.8,
        "lightning": 3,
        "lightningLength": 10,
        "status": "sapped",
        "statusDuration": 600,
        "hitEffect": "sapExplosion",
        "despawnSound": "explosionArtilleryShock",
        "backColor": "6d56bf",
        "frontColor": "bf92f9",
        "lightningColor": "bf92f9",
        "smokeEffect": "shootBigSmoke2"
      },
      "ejectEffect": "casing1",
      "shootSound": "shootArtillerySap"
    }
  ],
  "stepSound": "walkerStep"
};
