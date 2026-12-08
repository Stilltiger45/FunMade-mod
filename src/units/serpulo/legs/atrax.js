// Atrax — Serpulo, ветка «legs» (паукообразные).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/legs/atrax/ (имя файла = fm-atrax.png и fm-atrax-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "atrax",
  "displayName": "Atrax",
  "description": "Fires debilitating orbs of slag at ground targets. Can step over most terrain.",
  "descriptionRu": "Стреляет ослабляющими сгустками шлака по наземным целям. Переступает большинство препятствий.",
  "sprite": "sprites/units/serpulo/legs/atrax/fm-atrax.png",
  "type": "legs",
  "speed": 0.6,
  "drag": 0.4,
  "hitSize": 13,
  "rotateSpeed": 3,
  "targetAir": false,
  "health": 600,
  "armor": 3,
  "immunities": [
    "burning",
    "melting"
  ],
  "legCount": 4,
  "legLength": 9,
  "legForwardScl": 0.6,
  "legMoveSpace": 1.4,
  "hovering": true,
  "shadowElevation": 0.2,
  "weapons": [
    {
      "name": "fm-atrax-weapon",
      "top": false,
      "x": 7,
      "shootY": 3,
      "reload": 9,
      "recoil": 1,
      "bullet": {
        "type": "LiquidBulletType",
        "liquid": "slag",
        "damage": 13,
        "speed": 2.5,
        "drag": 0.009,
        "lifetime": 57,
        "collidesAir": false,
        "shootEffect": "shootSmall"
      },
      "shootSound": "shootAtrax"
    }
  ],
  "stepSound": "walkerStepSmall"
};
