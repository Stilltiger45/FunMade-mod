// Nova — Serpulo, ветка «healers» (мехи-хилиры).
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
  "id": "nova",
  "displayName": "Nova",
  "description": "Fires laser bolts that damage enemy targets and repair allied structures. Capable of flight.",
  "descriptionRu": "Стреляет лазерными снарядами, которые повреждают врагов и ремонтируют союзные постройки. Способен летать.",
  "sprite": "sprites/units/serpulo/healers/nova/fm-nova.png",
  "type": "mech",
  "canBoost": true,
  "boostMultiplier": 2,
  "speed": 0.55,
  "hitSize": 8,
  "health": 200,
  "buildSpeed": 0.3,
  "armor": 1,
  "abilities": [
    {
      "type": "RepairFieldAbility",
      "amount": 20,
      "reload": 120,
      "range": 100,
      "sameTypeHealMult": 0.15,
      "maxTargets": 6,
      "smartHeal": true,
      "smartDowntime": 240
    }
  ],
  "weapons": [
    {
      "name": "fm-heal-weapon",
      "top": false,
      "shootY": 2,
      "reload": 30,
      "x": 4.5,
      "alternate": false,
      "ejectEffect": "none",
      "recoil": 2,
      "shootSound": "shootLaser",
      "bullet": {
        "type": "LaserBoltBulletType",
        "speed": 5.2,
        "damage": 13,
        "lifetime": 30,
        "healPercent": 5,
        "pierce": true,
        "pierceBuilding": true,
        "pierceCap": 2,
        "collidesTeam": true,
        "backColor": "98ffa9",
        "frontColor": "ffffff"
      }
    }
  ]
};
