// Crawler — Serpulo, ветка «crawler» (юнит-смертник).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/crawler/crawler/ (имя файла = fm-crawler.png и fm-crawler-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "crawler",
  "displayName": "Crawler",
  "description": "Moves toward enemy targets and self-destructs, causing a large explosion.",
  "descriptionRu": "Бежит к вражеским целям и подрывает себя, нанося большой урон по площади.",
  "sprite": "sprites/units/serpulo/crawler/crawler/fm-crawler.png",
  "type": "mech",
  "controller": "SuicideAI",
  "speed": 1,
  "hitSize": 8,
  "health": 150,
  "range": 40,
  "mechSideSway": 0.25,
  "targetUnderBlocks": false,
  "weapons": [
    {
      "shootOnDeath": true,
      "reload": 24,
      "shootCone": 180,
      "mirror": false,
      "x": 0,
      "shootY": 0,
      "bullet": {
        "type": "BulletType",
        "collidesTiles": false,
        "collides": false,
        "rangeOverride": 25,
        "speed": 0,
        "instantDisappear": true,
        "splashDamage": 80,
        "splashDamageRadius": 44,
        "buildingDamageMultiplier": 0.68,
        "killShooter": true,
        "hittable": false,
        "collidesAir": true,
        "hitEffect": "pulverize"
      },
      "shootSound": "explosionCrawler"
    }
  ],
  "stepSound": "walkerStepTiny"
};
