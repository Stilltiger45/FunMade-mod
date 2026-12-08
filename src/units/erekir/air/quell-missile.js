// Quell Missile — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/quell-missile/ (имя файла = fm-quell-missile.png и fm-quell-missile-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "quell-missile",
  "displayName": "Quell Missile",
  "description": "Plasma missile launched by the Quell.",
  "descriptionRu": "Плазменная ракета, которую запускает Quell.",
  "sprite": "sprites/units/erekir/air/quell-missile/fm-quell-missile.png",
  "template": "MissileUnitType",
  "targetAir": false,
  "speed": 4.3,
  "maxRange": 6,
  "lifetime": 84,
  "health": 45,
  "outlineColor": "2d2f39",
  "trailColor": "6d56bf",
  "engineColor": "6d56bf",
  "loopSoundVolume": 0.1,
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
        "splashDamage": 110,
        "splashDamageRadius": 25,
        "collidesAir": false,
        "shootEffect": {
          "type": "WrapEffect",
          "effect": "shootQuellPulse",
          "color": "a393fe"
        }
      }
    }
  ]
};
