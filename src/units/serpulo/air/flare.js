// Flare — Serpulo, ветка «air» (боевая авиация).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/air/flare/ (имя файла = fm-flare.png и fm-flare-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "flare",
  "displayName": "Flare",
  "description": "Fires standard bullets at enemy ground targets.",
  "descriptionRu": "Стреляет обычными пулями по наземным целям.",
  "sprite": "sprites/units/serpulo/air/flare/fm-flare.png",
  "type": "flying",
  "flying": true,
  "speed": 2.7,
  "accel": 0.08,
  "drag": 0.04,
  "health": 70,
  "engineOffset": 5.75,
  "hitSize": 9,
  "itemCapacity": 10,
  "circleTarget": true,
  "omniMovement": false,
  "rotateSpeed": 5,
  "circleTargetRadius": 60,
  "targetFlags": [
    "generator"
  ],
  "weapons": [
    {
      "y": 1,
      "x": 0,
      "minShootVelocity": 2,
      "shootCone": 10,
      "reload": 80,
      "shoot": {
        "shots": 3,
        "shotDelay": 3
      },
      "mirror": false,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 2.5,
        "damage": 9,
        "inaccuracy": 4,
        "width": 7,
        "height": 9,
        "lifetime": 32,
        "ammoMultiplier": 2,
        "shootEffect": "shootSmall",
        "smokeEffect": "shootSmallSmoke"
      },
      "ejectEffect": "casing1"
    }
  ],
  "moveSound": "loopThruster"
};
