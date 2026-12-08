// Scepter — Serpulo, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/mechs/scepter/ (имя файла = fm-scepter.png и fm-scepter-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "scepter",
  "displayName": "Scepter",
  "description": "Fires a barrage of charged bullets at enemy targets.",
  "descriptionRu": "Обстреливает вражеские цели очередями заряженных снарядов.",
  "sprite": "sprites/units/serpulo/mechs/scepter/fm-scepter.png",
  "type": "mech",
  "speed": 0.36,
  "hitSize": 22,
  "rotateSpeed": 2.1,
  "health": 9000,
  "armor": 20,
  "singleTarget": true,
  "drownTimeMultiplier": 1.5,
  "abilities": [
    {
      "type": "ShieldRegenFieldAbility",
      "amount": 25,
      "max": 250,
      "reload": 60,
      "range": 60
    }
  ],
  "weapons": [
    {
      "name": "fm-scepter-weapon",
      "top": false,
      "x": 16,
      "y": 1,
      "shootY": 8,
      "reload": 45,
      "recoil": 5,
      "shake": 2,
      "inaccuracy": 3,
      "shoot": {
        "shots": 3,
        "shotDelay": 4
      },
      "bullet": {
        "type": "BasicBulletType",
        "speed": 8,
        "damage": 70,
        "width": 11,
        "height": 20,
        "lifetime": 27,
        "shrinkX": 0.4,
        "shrinkY": 0,
        "lightning": 2,
        "lightningLength": 6,
        "lightningDamage": 20,
        "bulletInterval": 4,
        "intervalBullet": {
          "type": "LightningBulletType",
          "damage": 5,
          "lightningLength": 3,
          "lightningLengthRand": 4,
          "lightningColor": "f3e979",
          "hitEffect": "hitLancerLow"
        },
        "shootEffect": "shootBig",
        "hitEffect": "blastExplosion",
        "lightningColor": "f3e979",
        "despawnSound": "shockBullet"
      },
      "ejectEffect": "casing3",
      "shootSound": "shootScepter"
    },
    {
      "name": "fm-scepter-mount",
      "x": 8.5,
      "y": 6,
      "reload": 12,
      "rotate": true,
      "rotateSpeed": 3,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 12,
        "damage": 20,
        "width": 4.5,
        "height": 35,
        "lifetime": 17.33,
        "shrinkX": 0.6,
        "shrinkY": 0
      },
      "ejectEffect": "casing1",
      "shootSound": "shootScepterSecondary"
    },
    {
      "name": "fm-scepter-mount",
      "x": 8.5,
      "y": -7,
      "reload": 15,
      "rotate": true,
      "rotateSpeed": 3,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 12,
        "damage": 20,
        "width": 4.5,
        "height": 35,
        "lifetime": 17.33,
        "shrinkX": 0.6,
        "shrinkY": 0
      },
      "ejectEffect": "casing1",
      "shootSound": "shootScepterSecondary"
    }
  ],
  "stepSound": "mechStep"
};
