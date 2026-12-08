// Stell — Erekir, ветка «tanks» (танки).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/tanks/stell/ (имя файла = fm-stell.png и fm-stell-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "stell",
  "displayName": "Stell",
  "description": "Fires standard bullets at enemy targets.",
  "descriptionRu": "Стреляет обычными пулями по вражеским целям.",
  "sprite": "sprites/units/erekir/tanks/stell/fm-stell.png",
  "template": "TankUnitType",
  "type": "tank",
  "hitSize": 12,
  "treadPullOffset": 3,
  "speed": 0.75,
  "rotateSpeed": 3.5,
  "health": 850,
  "armor": 6,
  "itemCapacity": 0,
  "floorMultiplier": 0.95,
  "treadRects": [
    [
      -20,
      -25,
      14,
      51
    ]
  ],
  "weapons": [
    {
      "name": "fm-stell-weapon",
      "reload": 50,
      "shootY": 4.5,
      "recoil": 1,
      "rotate": true,
      "rotateSpeed": 2.2,
      "mirror": false,
      "x": 0,
      "y": -0.75,
      "cooldownTime": 30,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "missile-large",
        "speed": 4,
        "damage": 40,
        "width": 5,
        "height": 7,
        "lifetime": 40,
        "hitSize": 4,
        "smokeEffect": "shootBigSmoke",
        "shootEffect": "shootBigColor",
        "hitColor": "feb380",
        "backColor": "feb380",
        "trailColor": "feb380",
        "frontColor": "ffffff",
        "trailWidth": 1.7,
        "trailLength": 5,
        "despawnEffect": "hitBulletColor",
        "hitEffect": "hitBulletColor"
      },
      "shootSound": "shootStell",
      "layerOffset": 0.0001,
      "heatColor": "f9350f"
    }
  ]
};
