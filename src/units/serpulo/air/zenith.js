// Zenith — Serpulo, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/air/zenith/ (имя файла = fm-zenith.png и fm-zenith-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "zenith",
  "displayName": "Zenith",
  "description": "Fires salvos of missiles at enemy targets.",
  "descriptionRu": "Выпускает залпы ракет по вражеским целям.",
  "sprite": "sprites/units/serpulo/air/zenith/fm-zenith.png",
  "type": "flying",
  "flying": true,
  "health": 700,
  "speed": 1.7,
  "accel": 0.04,
  "drag": 0.016,
  "range": 140,
  "hitSize": 20,
  "lowAltitude": true,
  "forceMultiTarget": true,
  "armor": 5,
  "engineOffset": 12,
  "engineSize": 3,
  "targetFlags": [
    "storage",
    "battery"
  ],
  "weapons": [
    {
      "name": "fm-zenith-missiles",
      "reload": 40,
      "x": 7,
      "rotate": true,
      "shake": 1,
      "shoot": {
        "shots": 2
      },
      "inaccuracy": 5,
      "velocityRnd": 0.2,
      "bullet": {
        "type": "MissileBulletType",
        "speed": 3,
        "damage": 14,
        "width": 8,
        "height": 8,
        "shrinkY": 0,
        "drag": -0.003,
        "homingRange": 60,
        "scaleKeepVelocity": true,
        "splashDamageRadius": 25,
        "splashDamage": 15,
        "lifetime": 50,
        "weaveScale": 6,
        "weaveMag": 1,
        "trailColor": "d06b53",
        "backColor": "d06b53",
        "frontColor": "ffa665",
        "hitEffect": "blastExplosion",
        "despawnEffect": "blastExplosion"
      },
      "shootSound": "shootMissileLong"
    }
  ]
};
