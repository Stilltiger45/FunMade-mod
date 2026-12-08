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
// Доступные по имени Java-классы: Effect, Draw, Fill, Lines, Drawf, Mathf,
// Color, Vars.
//
// Имя юнита в контенте — без префикса fm- (fm-oxynoe.json → "oxynoe").

const FM_HEAL = Color.valueOf("98ffa9");
const FM_WHITE = Color.valueOf("ffffff");
const FM_GRAY = Color.valueOf("808080");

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

// Oxynoe (корабль поддержки): струя пламени из сопла.
// Оригинал: цвет от белого через Pal.heal к серому, 8 кругов, разлетающихся
// вперёд на e.finpow() * 60 в пределах ±10°, радиус 0.65 + e.fout() * 1.5,
// плюс подсветка Drawf.light. Сами снаряды-капли невидимы — как в ванили.
const fmOxynoeShoot = new Effect(32, 80, cons(e => {
  const len = e.finpow() * 60;

  for (let i = 0; i < 8; i++) {
    const ang = e.rotation + (Math.random() - 0.5) * 10;
    const dist = Math.random() * len;
    const x = e.x + Mathf.cosDeg(ang) * dist;
    const y = e.y + Mathf.sinDeg(ang) * dist;

    Draw.color(FM_WHITE, FM_HEAL, FM_GRAY, e.fin());
    Fill.circle(x, y, 0.65 + e.fout() * 1.5);
    Drawf.light(x, y, 16 * e.fout(), FM_HEAL, 0.6);
  }
}));
fmOxynoeShoot.init();

// Navanax (корабль поддержки): хвост ЭМИ-снаряда — два треугольника
// перпендикулярно полёту, 30 * e.fslope() длиной.
const fmNavanaxTrail = new Effect(16, cons(e => {
  Draw.color(FM_HEAL);

  for (let s = -1; s <= 1; s += 2) {
    Drawf.tri(e.x, e.y, 4, 30 * e.fslope(), e.rotation + 90 * s);
  }
}));
fmNavanaxTrail.init();

// Navanax: взрыв ЭМИ-снаряда — вспышка-круг радиусом 100, кольцо по краю,
// 10 треугольников по окружности и свет.
const fmNavanaxHit = new Effect(50, 100, cons(e => {
  const rad = 100;

  Draw.color(FM_HEAL, e.fout());
  Fill.circle(e.x, e.y, rad);

  Draw.color(FM_HEAL);
  Lines.stroke(e.fout() * 3);
  Lines.circle(e.x, e.y, rad);

  const points = 10;
  const offset = Mathf.randomSeed(e.id, 360);

  for (let i = 0; i < points; i++) {
    const angle = (i * 360) / points + offset;
    Drawf.tri(
      e.x + Mathf.cosDeg(angle) * rad,
      e.y + Mathf.sinDeg(angle) * rad,
      6,
      50 * e.fout(),
      angle,
    );
  }

  Draw.color();
  Fill.circle(e.x, e.y, 12 * e.fout());
  Draw.color(FM_WHITE);
  Fill.circle(e.x, e.y, 6 * e.fout());
  Drawf.light(e.x, e.y, rad * 1.6, FM_HEAL, e.fout());
}));
fmNavanaxHit.init();

/* ---------------- привязка эффектов к юнитам ---------------- */

const fmLocus = Vars.content.unit("locus");
if (fmLocus != null) {
  fmLocus.weapons.get(0).bullet.shootEffect = fmLocusShoot;
  print("Locus rail muzzle effect applied");
} else {
  print("locus not found, rail muzzle effect skipped");
}

const fmOxynoe = Vars.content.unit("oxynoe");
if (fmOxynoe != null) {
  // оружие 0 — плазменное пламя, оружие 1 — точечная защита
  fmOxynoe.weapons.get(0).bullet.shootEffect = fmOxynoeShoot;
  print("Oxynoe flame effect applied");
} else {
  print("oxynoe not found, flame effect skipped");
}

const fmNavanax = Vars.content.unit("navanax");
if (fmNavanax != null) {
  const emp = fmNavanax.weapons.get(0).bullet;
  emp.trailEffect = fmNavanaxTrail;
  emp.hitEffect = fmNavanaxHit;
  print("Navanax EMP effects applied");
} else {
  print("navanax not found, EMP effects skipped");
}
