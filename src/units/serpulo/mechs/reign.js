// Reign — Serpulo, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/mechs/reign/ (имя файла = fm-reign.png и fm-reign-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "reign",
  "displayName": "Reign",
  "description": "Fires a barrage of massive piercing bullets at enemy targets.",
  "descriptionRu": "Обрушивает на вражеские цели массивные пробивающие снаряды.",
  "sprite": "sprites/units/serpulo/mechs/reign/fm-reign.png",
  "type": "mech",
  "speed": 0.4,
  "hitSize": 30,
  "rotateSpeed": 1.65,
  "health": 24000,
  "armor": 30,
  "weapons": [
    {
      "name": "fm-reign-weapon",
      "top": false,
      "x": 21.5,
      "y": 1,
      "shootY": 11,
      "reload": 9,
      "recoil": 5,
      "shake": 2,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 13,
        "damage": 80,
        "pierce": true,
        "pierceCap": 10,
        "width": 14,
        "height": 33,
        "lifetime": 15,
        "splashDamage": 18,
        "splashDamageRadius": 13,
        "fragBullets": 3,
        "fragLifeMin": 0,
        "fragRandomSpread": 30,
        "fragBullet": {
          "type": "BasicBulletType",
          "speed": 9,
          "damage": 20,
          "width": 10,
          "height": 10,
          "pierce": true,
          "pierceBuilding": true,
          "pierceCap": 3,
          "lifetime": 20,
          "splashDamage": 15,
          "splashDamageRadius": 10,
          "hitEffect": "flakExplosion"
        },
        "shootEffect": "shootBig",
        "hitEffect": "blastExplosion",
        "despawnSound": "explosion"
      },
      "ejectEffect": "casing4",
      "shootSound": "shootReign"
    }
  ],
  "stepSound": "mechStepHeavy"
};
