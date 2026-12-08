// Anthicus Missile — Erekir, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/mechs/anthicus-missile/ (имя файла = fm-anthicus-missile.png и fm-anthicus-missile-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "anthicus-missile",
  "displayName": "Anthicus Missile",
  "description": "Homing missile launched by the Anthicus.",
  "descriptionRu": "Самонаводящаяся ракета, которую запускает Anthicus.",
  "sprite": "sprites/units/erekir/mechs/anthicus-missile/fm-anthicus-missile.png",
  "template": "MissileUnitType",
  "speed": 3.35,
  "maxRange": 6,
  "lifetime": 100,
  "health": 55,
  "lowAltitude": true,
  "outlineColor": "2d2f39",
  "trailColor": "8ca9e8",
  "engineColor": "8ca9e8",
  "engineSize": 1.75,
  "weapons": [
    {
      "shootSound": "none",
      "shootCone": 360,
      "mirror": false,
      "reload": 1,
      "shootOnDeath": true,
      "shootOnDeathEffect": "massiveExplosion",
      "bullet": {
        "type": "ExplosionBulletType",
        "splashDamage": 140,
        "splashDamageRadius": 25,
        "collidesAir": false,
        "shootEffect": [
          {
            "type": "WrapEffect",
            "effect": "dynamicSpikes",
            "color": "8ca9e8",
            "rotation": 24
          },
          {
            "type": "WaveEffect",
            "colorFrom": "8ca9e8",
            "colorTo": "8ca9e8",
            "sizeTo": 40,
            "lifetime": 12,
            "strokeFrom": 4
          }
        ]
      }
    }
  ],
  "parts": [
    {
      "type": "FlarePart",
      "radius": 0,
      "radiusTo": 35,
      "stroke": 3,
      "rotation": 45,
      "y": -5,
      "followRotation": true,
      "progress": {
        "type": "life",
        "operations": [
          {
            "op": "slope"
          },
          {
            "op": "curve",
            "interp": "pow2In"
          }
        ]
      }
    }
  ]
};
