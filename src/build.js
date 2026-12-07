// Сборщик контента мода.
//
// Mindustry начиная с 7.0 не позволяет создавать контент из JavaScript
// (в scripts/global.js игры нет extendContent — там остался только extend(),
// который умеет лишь переопределять методы существующих Java-классов).
// Поэтому юниты описаны обычным JS (src/units/serpulo/, src/units/erekir/),
// а этот файл превращает
// их в content/units/*.json и bundles/*.properties, которые игра и читает.
//
// Запуск:  npm run build   (или: bun src/build.js / node src/build.js)

import { readdir, unlink, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { units } from "./units/index.js";
import visuals from "./visuals.js";
import { unitParts, weaponParts } from "./parts.js";

const MOD_NAME = "funmade-mod";
// Имена файлов контента и спрайтов НЕ должны совпадать с ванильными: иначе
// Mindustry считает файл патчем существующего контента (ContentParser.locate),
// а не новым юнитом. Поэтому все id получают префикс.
const ID_PREFIX = "fm-";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...p) => path.join(root, ...p);

const META = new Set(["id", "displayName", "description", "descriptionRu"]);
// Ключи, которые нельзя копировать из visuals.js: имя оружия и вложенные снаряды
// (фрагмент/интервальная пуля) обрабатываются отдельно, иначе в JSON попал бы
// объект без type.
const SKIP_MERGE = new Set(["name", "fragBullet", "intervalBullet"]);

// Дописывает поля, которых нет в описании юнита. Уже заданные значения
// (reload, damage, our geometry) не перетираются.
function mergeMissing(target, extra) {
  for (const [key, value] of Object.entries(extra ?? {})) {
    if (SKIP_MERGE.has(key)) continue;
    if (target[key] === undefined) target[key] = value;
  }
}

// Подмешивает эффекты/звуки/цвета из src/visuals.js.
// Спрайт снаряда всегда берётся из оригинала: в src/units/*.js он часто
// заменён на "missile-large" как заглушка.
function applyVisuals(content, vis) {
  if (!vis) return;
  mergeMissing(content, vis.unit);

  const byName = new Map();
  for (const w of vis.weapons ?? []) {
    if (w.weapon?.name) byName.set(w.weapon.name, w);
  }

  (content.weapons ?? []).forEach((weapon, index) => {
    const entry = (weapon.name && byName.get(weapon.name)) || (vis.weapons ?? [])[index];
    if (!entry) return;

    mergeMissing(weapon, entry.weapon);
    if (!weapon.bullet || !entry.bullet) return;

    if (entry.bullet.sprite) weapon.bullet.sprite = entry.bullet.sprite;
    mergeMissing(weapon.bullet, entry.bullet);

    // Пуля-обёртка со spawnUnit не рисуется: игра создаёт вместо неё юнит
    // (BulletType.spawnUnit), поэтому спрайт из оригинала ей не нужен, а
    // backColor есть только у BasicBulletType и превращается в
    // "Unknown field" при парсинге.
    if (weapon.bullet.spawnUnit) {
      delete weapon.bullet.sprite;
      delete weapon.bullet.backColor;
    }

    if (weapon.bullet.fragBullet && entry.bullet.fragBullet) {
      mergeMissing(weapon.bullet.fragBullet, entry.bullet.fragBullet);
    }
  });
}

async function main() {
  // Удаляем старые сгенерированные файлы, иначе переименованный/удалённый юнит
  // остался бы в content/ и игра приняла бы его за патч ванильного контента.
  for (const file of await readdir(at("content", "units"))) {
    if (file.endsWith(".json")) await unlink(at("content", "units", file));
  }

  const sprites = new Set(await readdir(at("sprites", "units")));
  const en = ["# Сгенерировано src/build.js — не редактируйте вручную.", ""];
  const ru = ["# Сгенерировано src/build.js — не редактируйте вручную.", ""];
  const ids = new Set();

  for (const unit of units) {
    const { id, displayName, description, descriptionRu, ...content } = unit;

    if (!id) throw new Error(`Юнит без id: ${JSON.stringify(unit).slice(0, 80)}`);
    if (ids.has(id)) throw new Error(`Повторяющийся id юнита: ${id}`);
    ids.add(id);

    applyVisuals(content, visuals[id]);

    // Детали (parts) нельзя взять из visuals.js: анимация деталей в JSON — это
    // объект PartProgress с цепочкой операций, поэтому они описаны вручную
    // в src/parts.js (перенос из UnitTypes.java v160.8).
    if (unitParts[id]?.length) {
      content.parts = [...(content.parts ?? []), ...unitParts[id]];
    }
    for (const weapon of content.weapons ?? []) {
      const parts = weaponParts[weapon.name];
      if (parts?.length) weapon.parts = [...(weapon.parts ?? []), ...parts];
    }

    const contentId = ID_PREFIX + id;

    // Основной спрайт: игра ищет его по имени контента внутри папки units.
    if (!sprites.has(`${contentId}.png`)) {
      throw new Error(`Нет спрайта sprites/units/${contentId}.png для юнита "${id}"`);
    }

    await writeFile(
      at("content", "units", `${contentId}.json`),
      JSON.stringify(content, null, 2) + "\n",
      "utf8",
    );

    const key = `unit.${MOD_NAME}-${contentId}`;
    en.push(`${key}.name = ${displayName}`, `${key}.description = ${description}`, "");
    ru.push(
      `${key}.name = ${id[0].toUpperCase() + id.slice(1)}`,
      `${key}.description = ${descriptionRu}`,
      "",
    );
  }

  await writeFile(at("bundles", "bundle.properties"), en.join("\n"), "utf8");
  await writeFile(at("bundles", "bundle_ru.properties"), ru.join("\n"), "utf8");

  console.log(`Готово: ${units.length} юнитов -> content/units/, bundles/`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
