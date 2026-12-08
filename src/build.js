// Сборщик содержания мода.
//
// Mindustry начиная с 7.0 не позволяет создавать контент из JavaScript
// (в scripts/global.js игры нет extendContent — там остался только extend(),
// который умеет лишь переопределять методы существующих Java-классов).
// Поэтому каждый юнит описан обычным JS-файлом вида
//
//     src/units/<планета>/<ветка>/<юнит>.js
//
// (по одному юниту на файл, без общих импортов — файл можно скопировать в
// другой мод целиком). Этот файл превращает их в
//
//     content/units/<планета>/<ветка>/fm-<юнит>.json
//     bundles/bundle.properties, bundles/bundle_ru.properties
//
// которые игра и читает. Запуск:  npm run build   (или: bun src/build.js)
//
// Текстуры юнит берёт напрямую: в файле юнита есть поле "sprite" с путём от
// корня мода (например sprites/units/serpulo/air/flare/fm-flare.png). Скрипт
// только проверяет, что файл есть и назван как имя контента — именно по имени
// файла (fm-<юнит>.png) игра и находит текстуру юнита.
//
// Текстуры оружия и частей лежат рядом и тоже с префиксом fm-, их имена
// указаны в самих юнитах (weapons[].name, parts[].suffix).

import { readdir, mkdir, rm, stat, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const MOD_NAME = "funmade-mod";
// Имена файлов контента и спрайтов НЕ должны совпадать с ванильными: иначе
// Mindustry считает файл патчем существующего контента (ContentParser.locate),
// а не новым юнитом. Поэтому все id получают префикс.
const ID_PREFIX = "fm-";

const PLANETS = ["serpulo", "erekir"];
// Мета-поля живут только в JS и в bundles, в JSON контента не попадают.
const META = new Set(["id", "displayName", "description", "descriptionRu", "sprite"]);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...p) => path.join(root, ...p);

async function branchNames(planet) {
  const entries = await readdir(at("src", "units", planet), { withFileTypes: true });
  return entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
}

async function collectUnits() {
  const units = [];
  for (const planet of PLANETS) {
    for (const branch of await branchNames(planet)) {
      const dir = at("src", "units", planet, branch);
      const files = (await readdir(dir)).filter((f) => f.endsWith(".js")).sort();
      for (const file of files) {
        const unit = (await import(pathToFileURL(path.join(dir, file)).href)).default;
        if (!unit || typeof unit !== "object") {
          throw new Error(`${planet}/${branch}/${file}: нет export default с объектом юнита`);
        }
        const expected = file.replace(/\.js$/, "");
        if (unit.id !== expected) {
          throw new Error(`${planet}/${branch}/${file}: id "${unit.id}" не совпадает с именем файла`);
        }
        units.push({ planet, branch, unit });
      }
    }
  }
  return units;
}

async function main() {
  const units = await collectUnits();
  if (!units.length) throw new Error("Не найдено ни одного юнита в src/units/*/*/*.js");

  // Контент целиком генерируется: старые файлы (в т.ч. от прежней плоской
  // раскладки) нельзя оставлять, иначе игра примет их за патчи ванильных юнитов.
  await rm(at("content", "units"), { recursive: true, force: true });

  const en = ["# Сгенерировано src/build.js — не редактируйте вручную.", ""];
  const ru = ["# Сгенерировано src/build.js — не редактируйте вручную.", ""];
  const ids = new Set();
  const perPlanet = new Map(PLANETS.map((p) => [p, 0]));

  for (const { planet, branch, unit } of units) {
    const { id, displayName, description, descriptionRu } = unit;

    if (!id || !displayName) throw new Error(`Юнит без id/displayName в ${planet}/${branch}`);
    const contentId = ID_PREFIX + id;
    if (ids.has(contentId)) throw new Error(`Повторяющийся id юнита: ${id}`);
    ids.add(contentId);

    const content = {};
    for (const [key, value] of Object.entries(unit)) {
      if (!META.has(key)) content[key] = value;
    }

    // Путь к текстуре задан в самом юните, а не выводится из расположения файла.
    if (!unit.sprite) {
      throw new Error(`${planet}/${branch}/${id}: нет поля "sprite" с путём к текстуре`);
    }
    if (path.basename(unit.sprite) !== `${contentId}.png`) {
      throw new Error(
        `${planet}/${branch}/${id}: файл текстуры должен называться ${contentId}.png — ` +
          `игра ищет текстуру юнита по имени контента (сейчас ${path.basename(unit.sprite)})`,
      );
    }
    try {
      await stat(at(unit.sprite));
    } catch {
      throw new Error(`${planet}/${branch}/${id}: нет файла текстуры ${unit.sprite}`);
    }

    await mkdir(at("content", "units", planet, branch), { recursive: true });
    await writeFile(
      at("content", "units", planet, branch, `${contentId}.json`),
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

    perPlanet.set(planet, perPlanet.get(planet) + 1);
  }

  await writeFile(at("bundles", "bundle.properties"), en.join("\n"), "utf8");
  await writeFile(at("bundles", "bundle_ru.properties"), ru.join("\n"), "utf8");

  const summary = PLANETS.map((p) => `${p}: ${perPlanet.get(p)}`).join(", ");
  console.log(`Готово: ${units.length} юнитов (${summary}) -> content/units/<планета>/<ветка>/, bundles/`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});