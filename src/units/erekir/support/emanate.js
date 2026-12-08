// Emanate — Erekir, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/support/emanate/ (имя файла = fm-emanate.png и fm-emanate-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "emanate",
  "displayName": "Emanate",
  "description": "Builds structures to defend the Acropolis core. Repairs structures with beams. Capable of carrying 2x2 structures.",
  "descriptionRu": "Строит оборону для ядра Acropolis, ремонтирует постройки лучами. Может переносить конструкции 2x2.",
  "sprite": "sprites/units/erekir/support/emanate/fm-emanate.png",
  "template": "ErekirUnitType",
  "type": "payload",
  "coreUnitDock": true,
  "isEnemy": false,
  "range": 65,
  "aimDst": 0,
  "faceTarget": true,
  "targetPriority": -2,
  "lowAltitude": false,
  "mineWalls": true,
  "mineFloor": false,
  "mineHardnessScaling": false,
  "flying": true,
  "mineSpeed": 9,
  "mineTier": 3,
  "buildSpeed": 1.5,
  "drag": 0.08,
  "speed": 7.5,
  "rotateSpeed": 8,
  "accel": 0.08,
  "itemCapacity": 110,
  "health": 700,
  "armor": 3,
  "hitSize": 12,
  "buildBeamOffset": 8,
  "payloadCapacity": 256,
  "pickupUnits": false,
  "vulnerableWithPayloads": true,
  "fogRadius": 0,
  "targetable": false,
  "hittable": false,
  "engineOffset": 7.5,
  "engineSize": 3.4,
  "weapons": [
    {
      "type": "RepairBeamWeapon",
      "widthSinMag": 0.11,
      "reload": 20,
      "x": 4.75,
      "y": 4.75,
      "rotate": false,
      "shootY": 0,
      "beamWidth": 0.7,
      "shootCone": 40,
      "mirror": true,
      "repairSpeed": 1.8,
      "fractionRepairSpeed": 0.03,
      "targetUnits": false,
      "targetBuildings": true,
      "autoTarget": false,
      "controllable": true,
      "bullet": {
        "type": "BulletType",
        "maxRange": 65
      }
    }
  ],
  "engines": [
    {
      "x": 8.75,
      "y": -3.25,
      "radius": 2.7,
      "rotation": 315
    },
    {
      "x": -8.75,
      "y": -3.25,
      "radius": 2.7,
      "rotation": 225
    },
    {
      "x": 7,
      "y": -8.75,
      "radius": 2.7,
      "rotation": 315
    },
    {
      "x": -7,
      "y": -8.75,
      "radius": 2.7,
      "rotation": 225
    }
  ]
};
