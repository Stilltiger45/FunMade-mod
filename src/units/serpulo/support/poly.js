// Poly — Serpulo, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/support/poly/ (имя файла = fm-poly.png и fm-poly-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "poly",
  "displayName": "Poly",
  "description": "Automatically rebuilds destroyed structures and assists other units in construction.",
  "descriptionRu": "Восстанавливает разрушенные постройки и помогает другим юнитам строить.",
  "sprite": "sprites/units/serpulo/support/poly/fm-poly.png",
  "type": "flying",
  "flying": true,
  "drag": 0.05,
  "speed": 2.6,
  "rotateSpeed": 15,
  "accel": 0.1,
  "range": 130,
  "health": 400,
  "buildSpeed": 0.4,
  "engineOffset": 6.5,
  "hitSize": 9,
  "lowAltitude": true,
  "mineTier": 2,
  "mineSpeed": 3.5,
  "abilities": [
    {
      "type": "RepairFieldAbility",
      "amount": 5,
      "reload": 480,
      "range": 50
    }
  ],
  "weapons": [
    {
      "name": "fm-poly-weapon",
      "top": false,
      "y": -2.5,
      "x": 3.75,
      "reload": 30,
      "recoil": 2,
      "velocityRnd": 0.5,
      "inaccuracy": 15,
      "alternate": true,
      "bullet": {
        "type": "MissileBulletType",
        "speed": 4,
        "damage": 12,
        "homingPower": 0.08,
        "weaveMag": 4,
        "weaveScale": 4,
        "lifetime": 50,
        "scaleKeepVelocity": true,
        "healPercent": 5.5,
        "collidesTeam": true,
        "shootEffect": "shootHeal",
        "smokeEffect": "hitLaser",
        "hitEffect": "hitLaser",
        "despawnEffect": "hitLaser",
        "frontColor": "ffffff",
        "backColor": "98ffa9",
        "trailColor": "98ffa9"
      },
      "shootSound": "shootMissilePlasmaShort"
    }
  ]
};
