// Сборщик контента мода.
//
// Mindustry начиная с 7.0 не позволяет создавать контент из JavaScript
// (в scripts/global.js игры нет extendContent — там остался только extend(),
// который умеет лишь переопределять методы существующих Java-классов).
// Поэтому юниты описаны обычным JS (src/units/*.js), а этот файл превращает
// их в content/units/*.json и bundles/*.properties, которые игра и читает.
//
// Запуск:  npm run build   (или: bun src/build.js / node src/build.js)

import { readdir, unlink, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { units } from "./units/index.js";

const MOD_NAME = "funmade-mod";
// Имена файлов контента и спрайтов НЕ должны совпадать с ванильными: иначе
// Mindustry считает файл патчем существующего контента (ContentParser.locate),
// а не новым юнитом. Поэтому все id получают префикс.
const ID_PREFIX = "fm-";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...p) => path.join(root, ...p);

const META = new Set(["id", "displayName", "description", "descriptionRu"]);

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
