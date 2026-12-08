// Antumbra — Serpulo, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/air/antumbra/ (имя файла = fm-antumbra.png и fm-antumbra-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "antumbra",
  "displayName": "Antumbra",
  "description": "Fires a barrage of bullets at enemy targets.",
  "descriptionRu": "Обстреливает вражеские цели шквалом снарядов и ракет.",
  "sprite": "sprites/units/serpulo/air/antumbra/fm-antumbra.png",
  "type": "flying",
  "flying": true,
  "speed": 0.8,
  "accel": 0.04,
  "drag": 0.04,
  "rotateSpeed": 1.9,
  "lowAltitude": true,
  "health": 7200,
  "armor": 17,
  "engineOffset": 21,
  "engineSize": 5.3,
  "hitSize": 46,
  "targetFlags": [
    "generator",
    "core"
  ],
  "weapons": [
    {
      "name": "fm-missiles-mount",
      "y": 8,
      "x": 17,
      "reload": 20,
      "rotateSpeed": 8,
      "rotate": true,
      "shadow": 6,
      "bullet": {
        "type": "MissileBulletType",
        "speed": 2.7,
        "damage": 18,
        "width": 8,
        "height": 8,
        "shrinkY": 0,
        "drag": -0.01,
        "splashDamageRadius": 20,
        "splashDamage": 37,
        "ammoMultiplier": 4,
        "lifetime": 50,
        "status": "blasted",
        "statusDuration": 60
      },
      "ejectEffect": "casing1",
      "shootSound": "shootMissile"
    },
    {
      "name": "fm-missiles-mount",
      "y": -8,
      "x": 17,
      "reload": 35,
      "rotateSpeed": 8,
      "rotate": true,
      "shadow": 6,
      "bullet": {
        "type": "MissileBulletType",
        "speed": 2.7,
        "damage": 18,
        "width": 8,
        "height": 8,
        "shrinkY": 0,
        "drag": -0.01,
        "splashDamageRadius": 20,
        "splashDamage": 37,
        "ammoMultiplier": 4,
        "lifetime": 50,
        "status": "blasted",
        "statusDuration": 60
      },
      "ejectEffect": "casing1",
      "shootSound": "shootMissile"
    },
    {
      "name": "fm-large-bullet-mount",
      "y": 2,
      "x": 10,
      "shootY": 10,
      "reload": 12,
      "shake": 1,
      "rotateSpeed": 2,
      "rotate": true,
      "shadow": 8,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 7,
        "damage": 55,
        "width": 12,
        "height": 18,
        "lifetime": 25,
        "shootEffect": "shootBig"
      },
      "ejectEffect": "casing1",
      "shootSound": "shootSpectre"
    }
  ],
  "loopSound": "loopHover"
};
