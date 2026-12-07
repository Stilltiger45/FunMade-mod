// Кастомные эффекты выстрела для юнитов мода (Rhino-скрипты Mindustry).
//
// JSON-контент не умеет описывать Effect-лямбды, поэтому формы, которые в
// оригинале нарисованы кодом, восстанавливаем здесь — 1:1 по UnitTypes.java
// (v160.8). Скрипты загружаются после контента, так что юнит уже существует.
//
// Документация: https://mindustrygame.github.io/wiki/modding/3-scripting
// Помощник cons() (из scripts/base.js) заворачивает JS-функцию в Java Cons.
// Внимание: штатный newEffect() из global.js в v160.8 не работает
// (обращается к несуществующему Effect.Effect), поэтому эффект создаём сами.
// Доступные по имени Java-классы: Effect, Draw, Drawf, Lines, Mathf, Vars.

// Locus (Т2 танк Эрекир): вспышка рельсы из ствола.
// В оригинале shootEffect рисует три треугольника — вперёд и по одному
// в стороны (перпендикулярно выстрелу), плюс маленькую искру назад.
const fmLocusShoot = new Effect(10, cons(e => {
  Draw.color(e.color);

  const w = 1.2 + 7 * e.fout();

  // основной луч вперёд
  Drawf.tri(e.x, e.y, w, 30 * e.fout(), e.rotation);
  // два коротких лучика в стороны, перпендикулярно выстрелу
  Drawf.tri(e.x, e.y, w * 0.9, 18 * e.fout(), e.rotation + 90);
  Drawf.tri(e.x, e.y, w * 0.9, 18 * e.fout(), e.rotation - 90);
  // короткая искра назад (отдача)
  Drawf.tri(e.x, e.y, w, 4 * e.fout(), e.rotation + 180);
}));
fmLocusShoot.init();

// имя юнита в контенте — без префикса fm- (fm-locus.json → "locus")
const fmLocus = Vars.content.unit("locus");
if (fmLocus != null) {
  fmLocus.weapons.get(0).bullet.shootEffect = fmLocusShoot;
  print("Locus rail muzzle effect applied");
} else {
  print("locus not found, rail muzzle effect skipped");
}
