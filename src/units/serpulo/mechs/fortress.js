// Fortress — Serpulo, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/mechs/fortress/ (имя файла = fm-fortress.png и fm-fortress-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "fortress",
  "displayName": "Fortress",
  "description": "Fires long-range artillery at enemy ground targets.",
  "descriptionRu": "Бьёт дальнобойной артиллерией по наземным целям.",
  "sprite": "sprites/units/serpulo/mechs/fortress/fm-fortress.png",
  "type": "mech",
  "speed": 0.43,
  "hitSize": 13,
  "rotateSpeed": 3,
  "targetAir": false,
  "health": 900,
  "armor": 9,
  "weapons": [
    {
      "name": "fm-artillery",
      "top": false,
      "x": 9,
      "y": 1,
      "reload": 60,
      "recoil": 4,
      "shake": 2,
      "bullet": {
        "type": "ArtilleryBulletType",
        "sprite": "shell",
        "speed": 2,
        "damage": 20,
        "lifetime": 102.5,
        "maxRange": 240,
        "width": 14,
        "height": 14,
        "collides": true,
        "collidesTiles": true,
        "splashDamage": 80,
        "splashDamageRadius": 35,
        "knockback": 0.8,
        "hitEffect": "blastExplosion",
        "backColor": "f9c27a",
        "frontColor": "fff8e8"
      },
      "ejectEffect": "casing2",
      "shootSound": "shootArtillery"
    }
  ],
  "stepSound": "mechStepSmall"
};
