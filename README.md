# FunMade-mod
mod for Mindustry

## Что это
Ванильные юниты Mindustry **v160.8** (Serpulo и Erekir), перенесённые в мод для изучения и тестов.
Каждый юнит — **отдельный самодостаточный JS-файл**: в нём прописано всё, что нужно юниту
(оружие, снаряды, эффекты выстрелов, цвета, анимация частей), без импортов и общих хелперов.
Такой файл можно целиком скопировать в свой мод и читать рядом с `UnitTypes.java`.

## Структура
Одна и та же раскладка у исходников, контента и спрайтов:

```
src/units/<планета>/<ветка>/<юнит>.js          # исходник: 1 юнит = 1 файл
content/units/<планета>/<ветка>/fm-<юнит>.json # генерируется сборкой, это и читает игра
sprites/units/<планета>/<ветка>/<юнит>/        # текстуры этого юнита
    fm-<юнит>.png                              #   корпус
    fm-<юнит>-cell.png, fm-<юнит>-leg.png ...   #   части, стволы, следы
```

Mindustry читает `content/units` рекурсивно, поэтому вложенные папки планеты/ветки работают
как обычно; имя контента берётся из имени файла, путь на него не влияет.

Общие текстуры оружия, которые используют несколько юнитов сразу, лежат в
`sprites/units/weapons/` (например `large-weapon.png` — у Dagger и Mace).

### Планеты и ветки
```
serpulo/
├── mechs/     Dagger → Mace → Fortress → Scepter → Reign      (мехи)
├── legs/      Atrax → Spiroct → Arkyid → Toxopid              (паукообразные)
├── crawler/   Crawler                                         (юнит-смертник)
├── air/       Flare → Horizon → Zenith → Antumbra → Eclipse   (авиация)
└── support/   Mono → Poly → Mega → Quad → Oct                 (поддержка)

erekir/
├── tanks/     Stell → Locus → Precept → Vanquish → Conquer    (танки)
├── mechs/     Merui → Cleroi → Anthicus → Tecta → Collaris    (шагоходы)
├── air/       Elude → Avert → Obviate → Quell → Disrupt       (авиация)
└── support/   Evoke → Incite → Emanate                        (строители ядра)
```
Снаряды-юниты лежат рядом со своими носителями: `erekir/mechs/anthicus-missile.js`,
`erekir/air/quell-missile.js`, `erekir/air/disrupt-missile.js`.

## Как взять юнита в свой мод
1. Скопируйте `src/units/<планета>/<ветка>/<юнит>.js` — это полное описание.
2. Скопируйте папку `sprites/units/<планета>/<ветка>/<юнит>/` в свой `sprites/units/`.
3. Либо возьмите готовый `content/units/<планета>/<ветка>/fm-<юнит>.json` — он уже собран
   из JS и читается игрой напрямую.

Мета-поля (`id`, `displayName`, `description`, `descriptionRu`) в игру не попадают: из `id`
получается имя файла контента, а тексты сборка пишет в `bundles/`.

## Сборка
```
bun src/build.js
```
Скрипт обходит `src/units/<планета>/<ветка>/*.js`, проверяет уникальность id и наличие
спрайта `fm-<юнит>.png`, пишет `content/units/<планета>/<ветка>/*.json` и `bundles/*.properties`.
Контент генерируется с нуля, поэтому переименованный или удалённый юнит не останется в моде.