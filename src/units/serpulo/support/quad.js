// Quad — Serpulo, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/support/quad/ (имя файла = fm-quad.png и fm-quad-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "quad",
  "displayName": "Quad",
  "description": "Drops plasma bombs on ground targets, repairing allied structures and damaging enemy ground targets. Capable of carrying medium-sized ground units.",
  "descriptionRu": "Сбрасывает плазменные бомбы: лечит союзные постройки и жжёт наземных врагов. Может переносить средних наземных юнитов.",
  "sprite": "sprites/units/serpulo/support/quad/fm-quad.png",
  "type": "payload",
  "armor": 10,
  "health": 6000,
  "speed": 1.2,
  "rotateSpeed": 2,
  "accel": 0.05,
  "drag": 0.017,
  "flying": true,
  "autoDropBombs": true,
  "circleTarget": true,
  "engineOffset": 13,
  "engineSize": 7,
  "faceTarget": false,
  "hitSize": 36,
  "payloadCapacity": 576,
  "buildSpeed": 2.5,
  "buildBeamOffset": 23,
  "range": 140,
  "targetAir": false,
  "targetFlags": [
    "battery",
    "factory"
  ],
  "weapons": [
    {
      "x": 0,
      "y": 0,
      "mirror": false,
      "reload": 55,
      "minShootVelocity": 0.01,
      "ignoreRotation": true,
      "shootCone": 180,
      "bullet": {
        "type": "BasicBulletType",
        "sprite": "large-bomb",
        "width": 30,
        "height": 30,
        "maxRange": 30,
        "collidesAir": false,
        "collides": false,
        "lifetime": 70,
        "keepVelocity": false,
        "spin": 2,
        "shrinkX": 0.7,
        "shrinkY": 0.7,
        "speed": 0,
        "healPercent": 15,
        "splashDamage": 220,
        "splashDamageRadius": 80,
        "damage": 154,
        "backColor": "98ffa9",
        "frontColor": "ffffff",
        "hitSound": "explosionQuad",
        "hitShake": 4,
        "despawnEffect": "greenBomb",
        "hitEffect": "massiveExplosion"
      },
      "shootSound": "shootQuad"
    }
  ],
  "loopSound": "loopHover"
};
