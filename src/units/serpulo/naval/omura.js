// Omura — Serpulo, ветка «naval» (боевые корабли).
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
  "id": "omura",
  "displayName": "Omura",
  "description": "Fires a long-range piercing railgun bolt at enemy targets.",
  "descriptionRu": "Стреляет дальнобойным пробивающим снарядом из рельсотрона по врагам.",
  "sprite": "sprites/units/serpulo/naval/omura/fm-omura.png",
  "type": "naval",
  "health": 22000,
  "speed": 0.62,
  "drag": 0.18,
  "hitSize": 58,
  "armor": 16,
  "accel": 0.19,
  "rotateSpeed": 0.9,
  "faceTarget": false,
  "moveSoundVolume": 1.1,
  "moveSound": "shipMoveBig",
  "moveSoundPitchMin": 0.9,
  "moveSoundPitchMax": 0.9,
  "trailLength": 70,
  "waveTrailX": 23,
  "waveTrailY": -32,
  "trailScl": 3.5,
  "weapons": [
    {
      "name": "fm-omura-cannon",
      "reload": 110,
      "cooldownTime": 90,
      "mirror": false,
      "x": 0,
      "y": -3.5,
      "rotateSpeed": 1.4,
      "rotate": true,
      "shootY": 23,
      "shake": 6,
      "recoil": 10.5,
      "shadow": 50,
      "shootSound": "shootOmura",
      "ejectEffect": "none",
      "bullet": {
        "type": "RailBulletType",
        "shootEffect": "railShoot",
        "length": 500,
        "pointEffectSpace": 60,
        "pierceEffect": "railHit",
        "pointEffect": "railTrail",
        "hitEffect": "massiveExplosion",
        "smokeEffect": "shootBig2",
        "damage": 1250,
        "pierceDamageFactor": 0.5
      }
    }
  ]
};
