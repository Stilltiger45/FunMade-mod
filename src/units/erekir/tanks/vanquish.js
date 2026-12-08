// Vanquish — Erekir, ветка «tanks» (танки).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/tanks/vanquish/ (имя файла = fm-vanquish.png и fm-vanquish-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "vanquish",
  "displayName": "Vanquish",
  "description": "Fires large piercing splitting bullets at enemy targets. Less affected by liquid drag.",
  "descriptionRu": "Стреляет крупными пробивающими снарядами, которые делятся на осколки. Меньше тормозит в жидкости.",
  "sprite": "sprites/units/erekir/tanks/vanquish/fm-vanquish.png",
  "template": "TankUnitType",
  "type": "tank",
  "hitSize": 28,
  "treadPullOffset": 4,
  "speed": 0.63,
  "health": 11000,
  "armor": 20,
  "itemCapacity": 0,
  "crushDamage": 2.6,
  "floorMultiplier": 0.5,
  "drownTimeMultiplier": 1.25,
  "immunities": [
    "burning",
    "melting"
  ],
  "crushFragile": true,
  "treadRects": [
    [
      -55,
      -61,
      28,
      130
    ]
  ],
  "weapons": [
    {
      "name": "fm-vanquish-weapon",
      "reload": 80,
      "shootY": 17.75,
      "shake": 5,
      "recoil": 4,
      "rotate": true,
      "rotateSpeed": 1,
      "mirror": false,
      "x": 0,
      "y": 0,
      "shadow": 28,
      "cooldownTime": 80,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "missile-large",
        "speed": 8,
        "damage": 150,
        "width": 9.5,
        "height": 18,
        "lifetime": 16,
        "hitSize": 6,
        "pierce": true,
        "pierceBuilding": true,
        "pierceCap": 2,
        "splashDamage": 50,
        "splashDamageRadius": 20,
        "maxRange": 190,
        "fragOnHit": false,
        "pierceFragCap": 1,
        "fragRandomSpread": 0,
        "fragSpread": 10,
        "fragBullets": 5,
        "fragVelocityMin": 1,
        "fragBullet": {
          "type": "BasicBulletType",
          "sprite": "missile-large",
          "speed": 8,
          "damage": 35,
          "width": 8,
          "height": 16,
          "lifetime": 10,
          "hitSize": 4,
          "splashDamage": 20,
          "splashDamageRadius": 10,
          "hitColor": "feb380",
          "backColor": "feb380",
          "trailColor": "feb380",
          "frontColor": "ffffff",
          "trailWidth": 2.8,
          "trailLength": 6,
          "hitEffect": "blastExplosion",
          "despawnEffect": "blastExplosion"
        },
        "shootEffect": "shootTitan",
        "smokeEffect": "shootSmokeTitan",
        "hitColor": "feb380",
        "backColor": "feb380",
        "trailColor": "feb380",
        "frontColor": "ffffff",
        "trailWidth": 3.1,
        "trailLength": 8,
        "hitEffect": "blastExplosion",
        "despawnEffect": "blastExplosion",
        "despawnSound": "explosionDull"
      },
      "shootSound": "shootTank",
      "layerOffset": 0.0001,
      "heatColor": "f9350f"
    },
    {
      "name": "fm-vanquish-point-weapon",
      "reload": 22,
      "x": 12,
      "y": 8.5,
      "shootY": 5.5,
      "recoil": 2,
      "rotate": true,
      "rotateSpeed": 2,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "missile-large",
        "speed": 12,
        "damage": 50,
        "width": 6.5,
        "height": 11,
        "shrinkY": 0,
        "shrinkX": 0.2,
        "lifetime": 15,
        "shootEffect": "sparkShoot",
        "smokeEffect": "shootBigSmoke",
        "hitColor": "feb380",
        "backColor": "feb380",
        "trailColor": "feb380",
        "frontColor": "ffffff",
        "trailWidth": 2.5,
        "trailLength": 5,
        "hitEffect": "blastExplosion",
        "despawnEffect": "hitBulletColor"
      },
      "shootSound": "shootStell"
    },
    {
      "name": "fm-vanquish-point-weapon",
      "reload": 27,
      "x": 12,
      "y": -9,
      "shootY": 5.5,
      "recoil": 2,
      "rotate": true,
      "rotateSpeed": 2,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "missile-large",
        "speed": 12,
        "damage": 50,
        "width": 6.5,
        "height": 11,
        "shrinkY": 0,
        "shrinkX": 0.2,
        "lifetime": 15
      }
    }
  ]
};
