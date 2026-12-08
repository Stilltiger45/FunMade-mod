// Precept — Erekir, ветка «tanks» (танки).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/tanks/precept/ (имя файла = fm-precept.png и fm-precept-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "precept",
  "displayName": "Precept",
  "description": "Fires piercing cluster bullets at enemy targets. Less affected by liquid drag",
  "descriptionRu": "Бьёт пробивающими кассетными снарядами. Меньше тормозит в жидкости.",
  "sprite": "sprites/units/erekir/tanks/precept/fm-precept.png",
  "template": "TankUnitType",
  "type": "tank",
  "hitSize": 24,
  "treadPullOffset": 5,
  "speed": 0.64,
  "rotateSpeed": 1.5,
  "health": 5000,
  "armor": 11,
  "itemCapacity": 0,
  "floorMultiplier": 0.65,
  "drownTimeMultiplier": 1.2,
  "immunities": [
    "burning",
    "melting"
  ],
  "crushFragile": true,
  "treadRects": [
    [
      -44,
      -22,
      30,
      75
    ],
    [
      -16,
      -53,
      17,
      60
    ]
  ],
  "weapons": [
    {
      "name": "fm-precept-weapon",
      "reload": 80,
      "shootY": 16,
      "recoil": 3,
      "rotate": true,
      "rotateSpeed": 1.625,
      "mirror": false,
      "shootCone": 2,
      "x": 0,
      "y": -1,
      "cooldownTime": 30,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "missile-large",
        "speed": 7,
        "damage": 120,
        "width": 7.5,
        "height": 13,
        "lifetime": 28,
        "hitSize": 6,
        "pierce": true,
        "pierceBuilding": true,
        "pierceCap": 2,
        "splashDamage": 50,
        "splashDamageRadius": 20,
        "fragBullets": 4,
        "fragBullet": {
          "type": "BasicBulletType",
          "sprite": "missile-large",
          "speed": 5,
          "damage": 35,
          "width": 5,
          "height": 7,
          "lifetime": 15,
          "hitSize": 4,
          "pierce": true,
          "pierceBuilding": true,
          "pierceCap": 3,
          "drag": 0.01,
          "hitColor": "feb380",
          "backColor": "feb380",
          "trailColor": "feb380",
          "frontColor": "ffffff",
          "trailWidth": 1.7,
          "trailLength": 3,
          "despawnEffect": "hitBulletColor",
          "hitEffect": "hitBulletColor"
        },
        "hitColor": "feb380",
        "backColor": "feb380",
        "trailColor": "feb380",
        "frontColor": "ffffff",
        "trailWidth": 2.8,
        "trailLength": 8,
        "hitEffect": "blastExplosion",
        "despawnEffect": "blastExplosion",
        "shootEffect": "shootTitan",
        "smokeEffect": "shootSmokeTitan",
        "trailEffect": "hitSquaresColor"
      },
      "shootSound": "explosionDull",
      "layerOffset": 0.0001,
      "heatColor": "f9350f"
    }
  ]
};
