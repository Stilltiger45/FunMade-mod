// Horizon — Serpulo, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/air/horizon/ (имя файла = fm-horizon.png и fm-horizon-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "horizon",
  "displayName": "Horizon",
  "description": "Drops clusters of bombs on enemy ground targets.",
  "descriptionRu": "Сбрасывает серии бомб на наземные цели.",
  "sprite": "sprites/units/serpulo/air/horizon/fm-horizon.png",
  "type": "flying",
  "flying": true,
  "health": 340,
  "speed": 1.65,
  "accel": 0.08,
  "drag": 0.03,
  "hitSize": 11,
  "targetAir": false,
  "engineOffset": 7.8,
  "range": 140,
  "faceTarget": false,
  "autoDropBombs": true,
  "armor": 3,
  "itemCapacity": 0,
  "circleTarget": true,
  "omniMovement": false,
  "rotateSpeed": 4.5,
  "circleTargetRadius": 40,
  "targetFlags": [
    "factory"
  ],
  "weapons": [
    {
      "minShootVelocity": 1,
      "x": 3,
      "shootY": 0,
      "reload": 12,
      "shootCone": 180,
      "inaccuracy": 15,
      "ignoreRotation": true,
      "bullet": {
        "type": "BombBulletType",
        "speed": 0.7,
        "damage": 13.5,
        "splashDamage": 27,
        "splashDamageRadius": 25,
        "width": 10,
        "height": 14,
        "shootEffect": "none",
        "smokeEffect": "none",
        "hitEffect": "flakExplosion",
        "status": "blasted",
        "statusDuration": 60
      },
      "shootSound": "shootHorizon",
      "ejectEffect": "none"
    }
  ],
  "moveSound": "loopThruster"
};
