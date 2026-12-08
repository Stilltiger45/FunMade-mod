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

Путь к текстуре юнит задаёт сам — полем `sprite` в своём JS-файле:

```js
"sprite": "sprites/units/serpulo/air/flare/fm-flare.png",
```

Сборка не выводит путь из расположения исходника, а берёт его из этого поля и проверяет,
что файл есть. Имя файла при этом обязательно совпадает с именем контента
(`fm-<юнит>.png`) — по нему игра и находит текстуру.

Mindustry читает `content/units` рекурсивно, поэтому вложенные папки планеты/ветки работают
как обычно; имя контента берётся из имени файла, путь на него не влияет.

Все текстуры мода начинаются с `fm-`, чтобы не совпадать с ванильными: одинаковое имя
с ванилью игра может принять за патч оригинального спрайта. Общие текстуры оружия, которые
используют несколько юнитов сразу, лежат в `sprites/units/weapons/`
(например `fm-large-weapon.png` — у Dagger и Mace); имя в поле `weapons[].name` — это имя
файла без `.png`.

### Планеты и ветки
```
serpulo/
├── mechs/         Dagger → Mace → Fortress → Scepter → Reign      (мехи)
├── legs/          Atrax → Spiroct → Arkyid → Toxopid              (паукообразные)
├── crawler/       Crawler                                         (юнит-смертник)
├── air/           Flare → Horizon → Zenith → Antumbra → Eclipse   (авиация)
├── support/       Mono → Poly → Mega → Quad → Oct                 (поддержка и строители)
├── healers/       Nova → Pulsar → Quasar → Vela → Corvus          (мехи-хилиры)
├── naval/         Risso → Minke → Bryde → Sei → Omura             (боевые корабли)
└── naval-support/ Retusa → Oxynoe → Cyerce → Aegires → Navanax    (корабли поддержки)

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

Мета-поля (`id`, `displayName`, `description`, `descriptionRu`, `sprite`) в игру не попадают:
из `id` получается имя файла контента, тексты сборка пишет в `bundles/`, а `sprite` —
подсказка сборке, где лежит текстура юнита.

## Сборка
```
bun src/build.js
```
Скрипт обходит `src/units/<планета>/<ветка>/*.js`, проверяет уникальность id, наличие файла
из поля `sprite` и то, что он назван `fm-<юнит>.png`, пишет
`content/units/<планета>/<ветка>/*.json` и `bundles/*.properties`.
Контент генерируется с нуля, поэтому переименованный или удалённый юнит не останется в моде.