// Pulsar — Serpulo, ветка «healers» (мехи-хилиры).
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
  "id": "pulsar",
  "displayName": "Pulsar",
  "description": "Fires arcs of electricity that damage enemy targets and repair allied structures. Capable of flight.",
  "descriptionRu": "Выпускает электрические дуги, которые повреждают врагов и ремонтируют союзные постройки. Способен летать.",
  "sprite": "sprites/units/serpulo/healers/pulsar/fm-pulsar.png",
  "type": "mech",
  "canBoost": true,
  "boostMultiplier": 1.6,
  "speed": 0.7,
  "hitSize": 11,
  "health": 320,
  "buildSpeed": 0.5,
  "armor": 4,
  "riseSpeed": 0.07,
  "descentSpeed": 0.07,
  "mineTier": 2,
  "mineSpeed": 3,
  "abilities": [
    {
      "type": "ShieldRegenFieldAbility",
      "amount": 20,
      "max": 40,
      "reload": 300,
      "range": 60
    }
  ],
  "weapons": [
    {
      "name": "fm-heal-shotgun-weapon",
      "top": false,
      "x": 5,
      "shake": 2.2,
      "y": 0.5,
      "shootY": 2.5,
      "reload": 36,
      "inaccuracy": 35,
      "shoot": {
        "shots": 3,
        "shotDelay": 0.5
      },
      "ejectEffect": "none",
      "recoil": 2.5,
      "shootSound": "shootPulsar",
      "bullet": {
        "type": "LightningBulletType",
        "lightningColor": "98ffa9",
        "hitColor": "98ffa9",
        "damage": 15,
        "lightningLength": 8,
        "lightningLengthRand": 7,
        "shootEffect": "shootHeal",
        "healPercent": 2,
        "lightningType": {
          "type": "BulletType",
          "speed": 0.0001,
          "damage": 0,
          "lifetime": 10,
          "hitEffect": "hitLancer",
          "despawnEffect": "none",
          "status": "shocked",
          "statusDuration": 10,
          "hittable": false,
          "healPercent": 1.6,
          "collidesTeam": true
        }
      }
    }
  ]
};
