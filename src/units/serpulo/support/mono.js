// Mono — Serpulo, ветка «support» (поддержка и строители).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/support/mono/ (имя файла = fm-mono.png и fm-mono-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "mono",
  "displayName": "Mono",
  "description": "Automatically mines copper and lead, depositing it into the core.",
  "descriptionRu": "Самостоятельно добывает медь и свинец и относит их в ядро.",
  "sprite": "sprites/units/serpulo/support/mono/fm-mono.png",
  "type": "flying",
  "flying": true,
  "drag": 0.06,
  "accel": 0.12,
  "speed": 1.5,
  "health": 100,
  "engineSize": 1.8,
  "engineOffset": 5.7,
  "range": 50,
  "isEnemy": false,
  "mineTier": 1,
  "mineSpeed": 2.5
};
