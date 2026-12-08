// Incite — Erekir, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/support/incite/ (имя файла = fm-incite.png и fm-incite-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "incite",
  "displayName": "Incite",
  "description": "Builds structures to defend the Citadel core. Repairs structures with a beam. Capable of carrying 2x2 structures.",
  "descriptionRu": "Строит оборону для ядра Citadel, ремонтирует постройки лучом. Может переносить конструкции 2x2.",
  "sprite": "sprites/units/erekir/support/incite/fm-incite.png",
  "template": "ErekirUnitType",
  "type": "payload",
  "coreUnitDock": true,
  "isEnemy": false,
  "range": 60,
  "aimDst": 0,
  "targetPriority": -2,
  "lowAltitude": false,
  "faceTarget": true,
  "mineWalls": true,
  "mineFloor": false,
  "mineHardnessScaling": false,
  "flying": true,
  "mineSpeed": 8,
  "mineTier": 3,
  "buildSpeed": 1.4,
  "drag": 0.08,
  "speed": 7,
  "rotateSpeed": 8,
  "accel": 0.09,
  "itemCapacity": 90,
  "health": 500,
  "armor": 2,
  "hitSize": 11,
  "payloadCapacity": 256,
  "pickupUnits": false,
  "vulnerableWithPayloads": true,
  "fogRadius": 0,
  "targetable": false,
  "hittable": false,
  "engineOffset": 7.2,
  "engineSize": 3.1,
  "drawBuildBeam": false,
  "weapons": [
    {
      "type": "RepairBeamWeapon",
      "widthSinMag": 0.11,
      "reload": 20,
      "x": 0,
      "y": 7.5,
      "rotate": false,
      "shootY": 0,
      "beamWidth": 0.7,
      "shootCone": 15,
      "mirror": false,
      "repairSpeed": 3.3,
      "fractionRepairSpeed": 0.06,
      "targetUnits": false,
      "targetBuildings": true,
      "autoTarget": false,
      "controllable": true,
      "bullet": {
        "type": "BulletType",
        "maxRange": 60
      },
      "layerOffset": -0.001
    },
    {
      "type": "BuildWeapon",
      "name": "fm-build-weapon",
      "rotate": true,
      "rotateSpeed": 7,
      "x": 3.5,
      "y": 3.75,
      "shootY": 3
    }
  ],
  "engines": [
    {
      "x": 6.25,
      "y": -0.25,
      "radius": 2.4,
      "rotation": 300
    },
    {
      "x": -6.25,
      "y": -0.25,
      "radius": 2.4,
      "rotation": 240
    }
  ]
};
