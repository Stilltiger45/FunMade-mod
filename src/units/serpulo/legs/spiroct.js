// Spiroct — Serpulo, ветка «legs» (паукообразные).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/legs/spiroct/ (имя файла = fm-spiroct.png и fm-spiroct-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "spiroct",
  "displayName": "Spiroct",
  "description": "Fires sapping laser beams at enemy targets, repairing itself in the process. Can step over most terrain.",
  "descriptionRu": "Бьёт ослабляющими лазерами и попутно лечится. Переступает большинство препятствий.",
  "sprite": "sprites/units/serpulo/legs/spiroct/fm-spiroct.png",
  "type": "legs",
  "speed": 0.54,
  "drag": 0.4,
  "hitSize": 15,
  "rotateSpeed": 3,
  "health": 1000,
  "armor": 9,
  "legCount": 6,
  "legLength": 13,
  "legForwardScl": 0.8,
  "legMoveSpace": 1.4,
  "legBaseOffset": 2,
  "hovering": true,
  "shadowElevation": 0.3,
  "weapons": [
    {
      "name": "fm-spiroct-weapon",
      "shootY": 4,
      "reload": 14,
      "recoil": 2,
      "rotate": true,
      "x": 8.5,
      "y": -1.5,
      "bullet": {
        "type": "SapBulletType",
        "sapStrength": 0.4,
        "length": 75,
        "damage": 23,
        "width": 0.54,
        "lifetime": 35,
        "knockback": -1.24,
        "shootEffect": "shootSmall",
        "hitColor": "bf92f9",
        "color": "bf92f9"
      },
      "shootSound": "shootSap"
    },
    {
      "name": "fm-mount-purple-weapon",
      "reload": 18,
      "rotate": true,
      "x": 4,
      "y": 3,
      "bullet": {
        "type": "SapBulletType",
        "sapStrength": 0.7,
        "length": 40,
        "damage": 18,
        "width": 0.4,
        "lifetime": 25,
        "knockback": -0.65,
        "shootEffect": "shootSmall",
        "hitColor": "bf92f9",
        "color": "bf92f9"
      },
      "shootSound": "shootSap"
    }
  ],
  "stepSound": "walkerStepSmall"
};
