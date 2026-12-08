// Vela — Serpulo, ветка «healers» (мехи-хилиры).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu, sprite) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/,
// sprite — прямой путь к текстуре юнита внутри мода.
//
// Текстуры оружия: sprites/units/weapons/fm-*.png (поле name = имя файла без .png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "vela",
  "displayName": "Vela",
  "description": "Fires a massive continuous laser beam that damages enemy targets, causes fires and repairs allied structures. Capable of flight.",
  "descriptionRu": "Стреляет массивным продолжительным лазерным лучом, который повреждает врагов, вызывает пожар и ремонтирует союзные постройки. Способен летать.",
  "sprite": "sprites/units/serpulo/healers/vela/fm-vela.png",
  "type": "mech",
  "hitSize": 24,
  "rotateSpeed": 1.8,
  "mechFrontSway": 1,
  "buildSpeed": 3,
  "mechStepParticles": true,
  "stepShake": 0.15,
  "drownTimeMultiplier": 1.3,
  "speed": 0.44,
  "boostMultiplier": 2.4,
  "engineOffset": 12,
  "engineSize": 6,
  "lowAltitude": true,
  "riseSpeed": 0.02,
  "descentSpeed": 0.02,
  "health": 8200,
  "armor": 16,
  "canBoost": true,
  "mechLandShake": 4,
  "immunities": [
    "burning"
  ],
  "singleTarget": true,
  "stepSound": "mechStep",
  "stepSoundPitch": 0.9,
  "stepSoundVolume": 0.25,
  "weapons": [
    {
      "name": "fm-vela-weapon",
      "mirror": false,
      "top": false,
      "shake": 4,
      "shootY": 14,
      "x": 0,
      "y": 0,
      "shoot": {
        "firstShotDelay": 39
      },
      "parentizeEffects": true,
      "reload": 155,
      "recoil": 0,
      "chargeSound": "chargeVela",
      "shootSound": "beamPlasma",
      "initialShootSound": "shootBeamPlasma",
      "continuous": true,
      "cooldownTime": 200,
      "bullet": {
        "type": "ContinuousLaserBulletType",
        "damage": 35,
        "length": 180,
        "hitEffect": "hitMeltHeal",
        "drawSize": 420,
        "lifetime": 160,
        "shake": 1,
        "despawnEffect": "smokeCloud",
        "smokeEffect": "none",
        "chargeEffect": "greenLaserChargeSmall",
        "incendChance": 0.1,
        "incendSpread": 5,
        "incendAmount": 1,
        "healPercent": 1,
        "collidesTeam": true,
        "colors": [
          "98ffa933",
          "98ffa980",
          "b6ffcb",
          "ffffff"
        ]
      },
      "shootStatus": "slow",
      "shootStatusDuration": 199
    },
    {
      "type": "RepairBeamWeapon",
      "name": "fm-repair-beam-weapon-center-large",
      "x": 11,
      "y": -7.5,
      "shootY": 6,
      "beamWidth": 0.8,
      "repairSpeed": 1.4,
      "bullet": {
        "type": "BulletType",
        "maxRange": 120
      }
    }
  ]
};
