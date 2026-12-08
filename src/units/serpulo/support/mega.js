// Mega — Serpulo, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/support/mega/ (имя файла = fm-mega.png и fm-mega-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "mega",
  "displayName": "Mega",
  "description": "Automatically repairs damaged structures. Capable of carrying blocks and small ground units.",
  "descriptionRu": "Ремонтирует повреждённые постройки. Может переносить блоки и небольших наземных юнитов.",
  "sprite": "sprites/units/serpulo/support/mega/fm-mega.png",
  "type": "payload",
  "flying": true,
  "mineTier": 3,
  "mineSpeed": 4,
  "health": 460,
  "armor": 3,
  "speed": 2.5,
  "accel": 0.06,
  "drag": 0.017,
  "lowAltitude": true,
  "engineOffset": 10.5,
  "faceTarget": false,
  "hitSize": 16.05,
  "engineSize": 3,
  "payloadCapacity": 256,
  "buildSpeed": 2.6,
  "isEnemy": false,
  "weapons": [
    {
      "name": "fm-heal-weapon-mount",
      "reload": 24,
      "x": 8,
      "y": -6,
      "rotate": true,
      "bullet": {
        "type": "LaserBoltBulletType",
        "speed": 5.2,
        "damage": 10,
        "lifetime": 35,
        "healPercent": 5.5,
        "collidesTeam": true,
        "backColor": "98ffa9",
        "frontColor": "ffffff"
      },
      "shootSound": "shootLaser"
    },
    {
      "name": "fm-heal-weapon-mount",
      "reload": 15,
      "x": 4,
      "y": 5,
      "rotate": true,
      "bullet": {
        "type": "LaserBoltBulletType",
        "speed": 5.2,
        "damage": 8,
        "lifetime": 35,
        "healPercent": 3,
        "collidesTeam": true,
        "backColor": "98ffa9",
        "frontColor": "ffffff"
      },
      "shootSound": "shootLaser"
    }
  ]
};
