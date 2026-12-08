// Dagger — Serpulo, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/serpulo/mechs/dagger/ (имя файла = fm-dagger.png и fm-dagger-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "dagger",
  "displayName": "Dagger",
  "description": "Fires standard bullets at enemy targets.",
  "descriptionRu": "Стреляет обычными пулями по вражеским целям.",
  "sprite": "sprites/units/serpulo/mechs/dagger/fm-dagger.png",
  "type": "mech",
  "speed": 0.5,
  "hitSize": 8,
  "health": 150,
  "weapons": [
    {
      "name": "fm-large-weapon",
      "x": 4,
      "y": 2,
      "reload": 13,
      "bullet": {
        "type": "BasicBulletType",
        "speed": 2.5,
        "damage": 9,
        "width": 7,
        "height": 9,
        "lifetime": 60
      },
      "ejectEffect": "casing1"
    }
  ]
};
