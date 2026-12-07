# FunMade-mod
mod for Mindustry

## Юниты
Перенесены ванильные юниты Mindustry v160.8. Разложены по планетам, внутри планеты — по веткам развития.

```
src/units/
├── serpulo/        # Serpulo
│   ├── mechs.js    # Dagger → Mace → Fortress → Scepter → Reign
│   ├── legs.js     # Atrax → Spiroct → Arkyid → Toxopid
│   ├── crawler.js  # Crawler (юнит-смертник)
│   ├── air.js      # Flare → Horizon → Zenith → Antumbra → Eclipse
│   └── support.js  # Mono → Poly → Mega → Quad → Oct
└── erekir/         # Erekir
    ├── tanks.js    # Stell → Locus → Precept → Vanquish → Conquer
    ├── mechs.js    # Merui → Cleroi → Anthicus → Tecta → Collaris
    ├── air.js      # Elude → Avert → Obviate → Quell → Disrupt
    ├── support.js  # Evoke → Incite → Emanate (строители ядра)
    └── missiles.js # Anthicus / Quell / Disrupt Missile (снаряды-юниты)
```

## Сборка
```
bun src/build.js
```
Скрипт собирает `content/units/*.json` и `bundles/*.properties` из `src/units/**`.
