// Merui — Erekir, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/mechs/merui/ (имя файла = fm-merui.png и fm-merui-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "merui",
  "displayName": "Merui",
  "description": "Fires long-range artillery at enemy ground targets. Can step over most terrain.",
  "descriptionRu": "Бьёт дальнобойной артиллерией по наземным целям. Переступает большинство препятствий.",
  "sprite": "sprites/units/erekir/mechs/merui/fm-merui.png",
  "template": "ErekirUnitType",
  "type": "legs",
  "speed": 0.72,
  "drag": 0.11,
  "hitSize": 9,
  "rotateSpeed": 3,
  "health": 680,
  "armor": 4,
  "legStraightness": 0.3,
  "stepShake": 0,
  "legCount": 6,
  "legLength": 8,
  "lockLegBase": true,
  "legContinuousMove": true,
  "legExtension": -2,
  "legBaseOffset": 3,
  "legMaxLength": 1.1,
  "legMinLength": 0.2,
  "legLengthScl": 0.96,
  "legForwardScl": 1.1,
  "legGroupSize": 3,
  "rippleScale": 0.2,
  "legMoveSpace": 1,
  "allowLegStep": true,
  "hovering": true,
  "legPhysicsLayer": false,
  "shadowElevation": 0.1,
  "targetAir": false,
  "weapons": [
    {
      "name": "fm-merui-weapon",
      "mirror": false,
      "x": 0,
      "y": 1,
      "shootY": 4,
      "reload": 63,
      "cooldownTime": 42,
      "bullet": {
        "type": "ArtilleryBulletType",
        "speed": 3,
        "damage": 40,
        "collidesTiles": true,
        "knockback": 0.8,
        "lifetime": 46,
        "width": 9,
        "height": 9,
        "splashDamage": 30,
        "splashDamageRadius": 19,
        "shrinkX": 0.6,
        "shrinkY": 0.2,
        "shootEffect": "shootSmallColor",
        "backColor": "8ca9e8",
        "hitColor": "8ca9e8",
        "frontColor": "ffffff",
        "trailLength": 27,
        "trailWidth": 2.5,
        "trailColor": "8ca9e8",
        "hitEffect": [
          "hitSquaresColor",
          {
            "type": "WaveEffect",
            "colorFrom": "8ca9e8",
            "colorTo": "8ca9e8",
            // в оригинале: sizeTo = splashDamageRadius + 2 (19 + 2); без поля
            // WaveEffect берёт дефолт 100 — волна выглядела огромной
            "sizeTo": 21,
            "lifetime": 9,
            "strokeFrom": 2
          }
        ],
        "despawnEffect": [
          "hitSquaresColor",
          {
            "type": "WaveEffect",
            "colorFrom": "8ca9e8",
            "colorTo": "8ca9e8",
            // в оригинале: sizeTo = splashDamageRadius + 2 (19 + 2); без поля
            // WaveEffect берёт дефолт 100 — волна выглядела огромной
            "sizeTo": 21,
            "lifetime": 9,
            "strokeFrom": 2
          }
        ]
      },
      "shootSound": "shootMerui",
      "heatColor": "ab3400"
    }
  ],
  "stepSound": "walkerStepTiny"
};
