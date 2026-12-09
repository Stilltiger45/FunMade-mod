# FunMade Mod

Mindustry mod that brings all vanilla units — Serpulo and Erekir, game version **v160.8** — back
into the game as 56 separate, readable units. Each unit is one file you can copy into your own mod.

> Мод для Mindustry: все ванильные юниты Serpulo и Erekir (v160.8) — 56 штук. Каждый юнит лежит
> в одном файле `content/units/...`, и игра читает его напрямую, без сборки.

**Скачать: [релизы](https://github.com/Stilltiger45/FunMade-mod/releases)** — файл
`FunMade-Mod-v2.0-alpha.zip` в разделе **Assets**. Текущая версия — 2.0 «Альфа», это пре-релиз.

## Установка
1. Скачайте `FunMade-Mod-v2.0-alpha.zip` со страницы релизов.
2. **Не распаковывайте** архив.
3. Положите его в папку модов Mindustry:
   - Windows: `%appdata%/Mindustry/mods/`
   - Linux: `~/.local/share/Mindustry/mods/`
   - macOS: `~/Library/Application Support/Mindustry/mods/`
   - Android: `Android/data/io.anuke.mindustry/files/mods/`
4. Запустите игру → **Моды** → включите **FunMade Mod** → перезапустите игру, если она попросит.
5. Юниты появятся в песочнице и в панели юнитов редактора карт, рядом с ванильными.

Нужна игра версии **160** или новее (сборка сделана на v160.8). В моде 56 юнитов:
35 на Serpulo и 21 на Erekir.

## Что это
Ванильные юниты Mindustry **v160.8** (Serpulo и Erekir), перенесённые в мод для изучения и тестов.
Каждый юнит — **один файл** `content/units/<планета>/<ветка>/fm-<юнит>.json`: в нём всё, что
описывает юнита (тип, здоровье, скорость, оружие, снаряды, эффекты выстрелов, анимация частей).
Файл читает сама игра: JS-исходников и промежуточной сборки в моде нет. Файл можно скопировать
в свой мод и читать рядом с `UnitTypes.java`.

## Структура
```
content/units/<планета>/<ветка>/fm-<юнит>.json # юнит: 1 файл = 1 юнит, его читает игра
sprites/units/<планета>/<ветка>/<юнит>/        # текстуры этого юнита
    fm-<юнит>.png                              #   корпус
    fm-<юнит>-cell.png, fm-<юнит>-leg.png ...   #   части, стволы, следы
```

Текстуру игра ищет по имени контента: юнит `fm-oxynoe` рисуется из `fm-oxynoe.png`, его
клетки — из `fm-oxynoe-cell.png`. Поэтому файл корпуса обязан называться так же, как файл
контента; папка внутри `sprites/` на поиск не влияет.

Названия и описания юнитов лежат отдельно, в `bundles/bundle.properties` и
`bundles/bundle_ru.properties` — это тексты для игры, а не часть юнита.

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
1. Скопируйте `content/units/<планета>/<ветка>/fm-<юнит>.json` — это полное описание юнита.
2. Скопируйте папку `sprites/units/<планета>/<ветка>/<юнит>/` в свой `sprites/units/`.
3. Добавьте в свой `bundles/bundle.properties` две строки:
   `unit.<имя мода>-fm-<юнит>.name` и `unit.<имя мода>-fm-<юнит>.description`.

Имя контента в игре — это имя файла с префиксом мода: файл `fm-oxynoe.json` в моде
`funmade-mod` даёт юнита `funmade-mod-fm-oxynoe`. По этому имени строятся ключи перевода
и имена текстур.

## Правка юнита
Файл юнита в `content/units/` — единственный источник, сборки нет. Меняйте JSON, перезапускайте
игру — правки видны сразу. Если переименовываете юнита, переименуйте и `fm-<юнит>.png`,
и ключи в `bundles/`. Старые файлы не удалятся сами: удаляйте их вручную.

## Ссылки
- Релизы (скачать ZIP): https://github.com/Stilltiger45/FunMade-mod/releases
- Исходный код игры, с которым сверялись юниты: https://github.com/Anuken/Mindustry
