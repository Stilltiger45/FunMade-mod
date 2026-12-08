// Disrupt Missile — Erekir, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/air/disrupt-missile/ (имя файла = fm-disrupt-missile.png и fm-disrupt-missile-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "disrupt-missile",
  "displayName": "Disrupt Missile",
  "description": "Long-range suppression missile launched by the Disrupt.",
  "descriptionRu": "Дальнобойная ракета подавления, которую запускает Disrupt.",
  "sprite": "sprites/units/erekir/air/disrupt-missile/fm-disrupt-missile.png",
  "template": "MissileUnitType",
  "targetAir": false,
  "speed": 4.6,
  "maxRange": 5,
  "health": 70,
  "homingDelay": 10,
  "lowAltitude": true,
  "engineSize": 3,
  "outlineColor": "2d2f39",
  "engineColor": "6d56bf",
  "trailColor": "6d56bf",
  "deathExplosionEffect": "none",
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
        "splashDamage": 140,
        "splashDamageRadius": 25,
        "collidesAir": false,
        "suppressionRange": 140,
        "shootEffect": {
          "type": "ExplosionEffect",
          "lifetime": 50,
          "waveStroke": 5,
          "waveLife": 12,
          "waveColor": "b8a6ff",
          "sparkColor": "a393fe",
          "smokeColor": "a393fe",
          "waveRad": 40,
          "smokeSize": 4,
          "smokes": 7,
          "smokeSizeBase": 0,
          "sparks": 10,
          "sparkRad": 40,
          "sparkLen": 6,
          "sparkStroke": 2
        }
      }
    }
  ],
  "parts": [
    {
      "type": "ShapePart",
      "circle": true,
      "y": -0.25,
      "radius": 1.5,
      "color": "a393fe",
      "colorTo": "ffffff",
      "progress": {
        "type": "life",
        "operations": [
          {
            "op": "curve",
            "interp": "pow5In"
          }
        ]
      }
    },
    {
      "type": "RegionPart",
      "suffix": "-fin",
      "mirror": true,
      "x": 0.75,
      "y": -1.5,
      "moveY": 1.5,
      "moveRot": 32,
      "rotation": -6,
      "progress": {
        "type": "life",
        "operations": [
          {
            "op": "mul",
            "amount": 3
          },
          {
            "op": "curve",
            "interp": "pow5In"
          }
        ]
      }
    }
  ]
};
