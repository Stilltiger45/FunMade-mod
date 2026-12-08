// Eclipse — Serpulo, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/air/eclipse/ (имя файла = fm-eclipse.png и fm-eclipse-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "eclipse",
  "displayName": "Eclipse",
  "description": "Fires two piercing lasers and a barrage of flak at enemy targets.",
  "descriptionRu": "Бьёт двумя пробивающими лазерами и осыпает врагов осколочными снарядами.",
  "sprite": "sprites/units/serpulo/air/eclipse/fm-eclipse.png",
  "type": "flying",
  "flying": true,
  "speed": 0.54,
  "accel": 0.04,
  "drag": 0.04,
  "rotateSpeed": 1,
  "lowAltitude": true,
  "health": 22000,
  "engineOffset": 38,
  "engineSize": 7.3,
  "hitSize": 58,
  "armor": 22,
  "targetFlags": [
    "reactor",
    "battery",
    "core"
  ],
  "weapons": [
    {
      "name": "fm-large-laser-mount",
      "shake": 4,
      "shootY": 9,
      "x": 18,
      "y": 5,
      "rotateSpeed": 2,
      "reload": 45,
      "recoil": 4,
      "shadow": 20,
      "rotate": true,
      "bullet": {
        "type": "LaserBulletType",
        "damage": 115,
        "sideAngle": 20,
        "sideWidth": 1.5,
        "sideLength": 80,
        "width": 25,
        "length": 230,
        "shootEffect": "shockwave",
        "colors": [
          "ec7458aa",
          "ff9c5a"
        ]
      },
      "shootSound": "shootEclipse"
    },
    {
      "name": "fm-large-artillery",
      "x": 11,
      "y": 27,
      "rotateSpeed": 2,
      "reload": 9,
      "shadow": 7,
      "rotate": true,
      "recoil": 0.5,
      "shootY": 7.25,
      "bullet": {
        "type": "FlakBulletType",
        "speed": 4,
        "damage": 15,
        "ammoMultiplier": 4,
        "splashDamage": 65,
        "splashDamageRadius": 25,
        "collidesGround": true,
        "lifetime": 47,
        "status": "blasted",
        "statusDuration": 60
      },
      "shootSound": "shootCyclone"
    },
    {
      "name": "fm-large-artillery",
      "y": -13,
      "x": 20,
      "reload": 12,
      "rotateSpeed": 7,
      "shake": 1,
      "rotate": true,
      "shadow": 12,
      "shootY": 7.25,
      "bullet": {
        "type": "FlakBulletType",
        "speed": 4,
        "damage": 15,
        "ammoMultiplier": 4,
        "splashDamage": 65,
        "splashDamageRadius": 25,
        "collidesGround": true,
        "lifetime": 47,
        "status": "blasted",
        "statusDuration": 60
      },
      "ejectEffect": "casing1",
      "shootSound": "shootCyclone"
    }
  ],
  "loopSound": "loopHover"
};
