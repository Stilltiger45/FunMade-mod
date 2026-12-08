// Mace — Serpulo, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/mechs/mace/ (имя файла = fm-mace.png и fm-mace-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "mace",
  "displayName": "Mace",
  "description": "Fires streams of flame at enemy targets.",
  "descriptionRu": "Обдаёт вражеские цели потоком пламени.",
  "sprite": "sprites/units/serpulo/mechs/mace/fm-mace.png",
  "type": "mech",
  "speed": 0.5,
  "hitSize": 10,
  "health": 550,
  "armor": 4,
  "immunities": [
    "burning"
  ],
  "weapons": [
    {
      "name": "fm-flamethrower",
      "top": false,
      "shootY": 2,
      "reload": 22,
      "recoil": 1,
      "bullet": {
        "type": "BulletType",
        "speed": 4.2,
        "damage": 74,
        "ammoMultiplier": 3,
        "hitSize": 7,
        "lifetime": 13,
        "pierce": true,
        "pierceBuilding": true,
        "pierceCap": 2,
        "status": "burning",
        "statusDuration": 300,
        "keepVelocity": false,
        "hittable": false,
        "shootEffect": "shootSmallFlame",
        "hitEffect": "hitFlameSmall"
      },
      "shootSound": "shootFlame"
    }
  ]
};
