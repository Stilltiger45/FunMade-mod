// Oct — Serpulo, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/support/oct/ (имя файла = fm-oct.png и fm-oct-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "oct",
  "displayName": "Oct",
  "description": "Protects nearby allies with a regenerating shield. Capable of carrying most ground units.",
  "descriptionRu": "Прикрывает союзников восстанавливающимся щитом. Может переносить почти любых наземных юнитов.",
  "sprite": "sprites/units/serpulo/support/oct/fm-oct.png",
  "type": "payload",
  "controller": "DefenderAI",
  "armor": 20,
  "health": 24000,
  "speed": 0.8,
  "rotateSpeed": 1,
  "accel": 0.04,
  "drag": 0.018,
  "flying": true,
  "engineOffset": 46,
  "engineSize": 7.8,
  "faceTarget": false,
  "hitSize": 66,
  "payloadCapacity": 1936,
  "buildSpeed": 4,
  "drawShields": false,
  "lowAltitude": true,
  "buildBeamOffset": 43,
  "abilities": [
    {
      "type": "ForceFieldAbility",
      "radius": 140,
      "regen": 4,
      "max": 7000,
      "cooldown": 480,
      "sides": 8,
      "rotation": 0
    },
    {
      "type": "RepairFieldAbility",
      "amount": 130,
      "reload": 120,
      "range": 140
    }
  ],
  "loopSound": "loopHover"
};
