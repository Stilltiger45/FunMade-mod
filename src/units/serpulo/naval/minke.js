// Minke — Serpulo, ветка «naval» (боевые корабли).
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
  "id": "minke",
  "displayName": "Minke",
  "description": "Fires shells and standard bullets at enemy ground targets.",
  "descriptionRu": "Стреляет артиллерийскими снарядами и стандартными пулями по наземным целям.",
  "sprite": "sprites/units/serpulo/naval/minke/fm-minke.png",
  "type": "naval",
  "health": 600,
  "speed": 0.9,
  "drag": 0.15,
  "hitSize": 13,
  "armor": 4,
  "accel": 0.3,
  "rotateSpeed": 2.6,
  "faceTarget": false,
  "moveSoundVolume": 0.55,
  "moveSoundPitchMin": 0.9,
  "moveSoundPitchMax": 0.9,
  "moveSound": "shipMove",
  "trailLength": 20,
  "waveTrailX": 5.5,
  "waveTrailY": -4,
  "trailScl": 1.9,
  "weapons": [
    {
      "name": "fm-mount-weapon",
      "reload": 10,
      "x": 5,
      "y": 3.5,
      "rotate": true,
      "rotateSpeed": 5,
      "inaccuracy": 8,
      "ejectEffect": "casing1",
      "shootSound": "shootDuo",
      "bullet": {
        "type": "FlakBulletType",
        "speed": 4.2,
        "damage": 3,
        "lifetime": 52.5,
        "ammoMultiplier": 4,
        "shootEffect": "shootSmall",
        "width": 6,
        "height": 8,
        "hitEffect": "flakExplosion",
        "splashDamage": 40.5,
        "splashDamageRadius": 15
      }
    },
    {
      "name": "fm-artillery-mount",
      "reload": 30,
      "x": 5,
      "y": -5,
      "rotate": true,
      "inaccuracy": 2,
      "rotateSpeed": 2,
      "shake": 1.5,
      "ejectEffect": "casing2",
      "shootSound": "shootArtillerySmall",
      "bullet": {
        "type": "ArtilleryBulletType",
        "sprite": "shell",
        "speed": 3,
        "damage": 20,
        "hitEffect": "flakExplosion",
        "knockback": 0.8,
        "lifetime": 73.5,
        "width": 11,
        "height": 11,
        "collidesTiles": false,
        "splashDamageRadius": 22.5,
        "splashDamage": 40
      }
    }
  ]
};
