// Quasar — Serpulo, ветка «healers» (мехи-хилиры).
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
  "id": "quasar",
  "displayName": "Quasar",
  "description": "Fires piercing laser beams that damage enemy targets and repair allied structures. Capable of flight. Shielded.",
  "descriptionRu": "Стреляет пробивающими лазерными лучами, которые повреждают врагов и ремонтируют союзные постройки. Способен летать. Имеет щит.",
  "sprite": "sprites/units/serpulo/healers/quasar/fm-quasar.png",
  "type": "mech",
  "mineTier": 3,
  "boostMultiplier": 2,
  "health": 640,
  "buildSpeed": 1.1,
  "canBoost": true,
  "armor": 9,
  "mechLandShake": 2,
  "riseSpeed": 0.05,
  "descentSpeed": 0.05,
  "mechFrontSway": 0.55,
  "stepSound": "mechStepSmall",
  "stepSoundPitch": 0.9,
  "stepSoundVolume": 0.6,
  "speed": 0.5,
  "hitSize": 13,
  "mineSpeed": 4,
  "drawShields": false,
  "abilities": [
    {
      "type": "ForceFieldAbility",
      "radius": 60,
      "regen": 0.4,
      "max": 500,
      "cooldown": 360
    }
  ],
  "weapons": [
    {
      "name": "fm-beam-weapon",
      "top": false,
      "shake": 2,
      "shootY": 4,
      "x": 6.5,
      "reload": 55,
      "recoil": 4,
      "shootSound": "shootLancer",
      "bullet": {
        "type": "LaserBulletType",
        "damage": 45,
        "recoil": 0,
        "sideAngle": 45,
        "sideWidth": 1,
        "sideLength": 70,
        "healPercent": 10,
        "collidesTeam": true,
        "length": 150,
        "colors": [
          "98ffa966",
          "98ffa9",
          "ffffff"
        ]
      }
    }
  ]
};
