// Locus — Erekir, ветка «tanks» (танки).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/tanks/locus/ (имя файла = fm-locus.png и fm-locus-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "locus",
  "displayName": "Locus",
  "description": "Fires alternating bullets at enemy targets.",
  "descriptionRu": "Стреляет по вражеским целям попеременно из двух стволов.",
  "sprite": "sprites/units/erekir/tanks/locus/fm-locus.png",
  "template": "TankUnitType",
  "type": "tank",
  "hitSize": 18,
  "treadPullOffset": 5,
  "speed": 0.7,
  "rotateSpeed": 2.6,
  "health": 2100,
  "armor": 8,
  "itemCapacity": 0,
  "floorMultiplier": 0.8,
  "crushFragile": true,
  "treadRects": [
    [
      -31,
      -38,
      19,
      76
    ]
  ],
  "weapons": [
    {
      "name": "fm-locus-weapon",
      "reload": 18,
      "shootY": 10,
      "recoil": 1,
      "rotate": true,
      "rotateSpeed": 1.4,
      "mirror": false,
      "shootCone": 2,
      "x": 0,
      "y": 0,
      "cooldownTime": 30,
      "shoot": {
        "type": "ShootAlternate",
        "spread": 3.5
      },
      "bullet": {
        "type": "LaserBulletType",
        "length": 160,
        "damage": 48,
        "width": 4,
        "lengthFalloff": 0,
        "sideLength": 0,
        "sideWidth": 0,
        "sideAngle": 0,
        "colors": [
          "ffffff",
          "feb380",
          "feb380"
        ],
        "hitColor": "feb380",
        "shootEffect": "shootBigColor",
        "hitEffect": "hitBulletColor",
        "despawnEffect": "none",
        "smokeEffect": "colorSpark",
        "laserEffect": "none"
      },
      "shootSound": "shootLocus",
      "layerOffset": 0.0001,
      "heatColor": "f9350f"
    }
  ]
};
