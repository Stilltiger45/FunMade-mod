// Evoke — Erekir, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/support/evoke/ (имя файла = fm-evoke.png и fm-evoke-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "evoke",
  "displayName": "Evoke",
  "description": "Builds structures to defend the Bastion core. Repairs structures with a beam. Capable of carrying 2x2 structures.",
  "descriptionRu": "Строит оборону для ядра Bastion, ремонтирует постройки лучом. Может переносить конструкции 2x2.",
  "sprite": "sprites/units/erekir/support/evoke/fm-evoke.png",
  "template": "ErekirUnitType",
  "type": "payload",
  "coreUnitDock": true,
  "isEnemy": false,
  "range": 60,
  "aimDst": 0,
  "faceTarget": true,
  "targetPriority": -2,
  "lowAltitude": false,
  "mineWalls": true,
  "mineFloor": false,
  "mineHardnessScaling": false,
  "flying": true,
  "mineSpeed": 6,
  "mineTier": 3,
  "buildSpeed": 1.2,
  "drag": 0.08,
  "speed": 5.6,
  "rotateSpeed": 7,
  "accel": 0.09,
  "itemCapacity": 60,
  "health": 300,
  "armor": 1,
  "hitSize": 9,
  "engineSize": 0,
  "payloadCapacity": 256,
  "pickupUnits": false,
  "vulnerableWithPayloads": true,
  "fogRadius": 0,
  "targetable": false,
  "hittable": false,
  "weapons": [
    {
      "type": "RepairBeamWeapon",
      "widthSinMag": 0.11,
      "reload": 20,
      "x": 0,
      "y": 6.5,
      "rotate": false,
      "shootY": 0,
      "beamWidth": 0.7,
      "repairSpeed": 3.1,
      "fractionRepairSpeed": 0.06,
      "shootCone": 15,
      "mirror": false,
      "targetUnits": false,
      "targetBuildings": true,
      "autoTarget": false,
      "controllable": true,
      "bullet": {
        "type": "BulletType",
        "maxRange": 60
      }
    }
  ],
  "engines": [
    {
      "x": 5.25,
      "y": 4.75,
      "radius": 2.2,
      "rotation": 45
    },
    {
      "x": -5.25,
      "y": 4.75,
      "radius": 2.2,
      "rotation": 135
    },
    {
      "x": 5.75,
      "y": -5.5,
      "radius": 2.2,
      "rotation": 315
    },
    {
      "x": -5.75,
      "y": -5.5,
      "radius": 2.2,
      "rotation": 225
    }
  ]
};
