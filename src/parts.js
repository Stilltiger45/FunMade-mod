// Подвижные детали (parts) юнитов и оружия — перенесены из Mindustry v160.8,
// core/src/mindustry/content/UnitTypes.java (и erekir-missile из erekir-air.js).
//
// Почему отдельный файл, а не visuals.js: visuals.js генерируется экстрактором
// из Java и содержит простые значения (цвета, звуки, имена эффектов). Детали —
// это объекты RegionPart/ShapePart/HoverPart/FlarePart, а их анимация — это
// PartProgress, который в JSON описывается объектом с операциями:
//
//   "progress": { "type": "reload", "operations": [
//       {"op": "inv"}, {"op": "mul", "amount": 1.3}, {"op": "add", "amount": 0.1}>
//   ]}
//
// ContentParser.put(PartProgress.class, ...) понимает: строку-константу
// (reload, smoothReload, warmup, charge, recoil, heat, life, time, число) либо
// объект {type, op/operation | ops/operations}. Операции: inv, slope, clamp,
// delay{amount}, sustain{offset,grow,sustain}, shorten{amount},
// compress{start,end}, add{amount|other}, blend{other,amount}, mul{amount|other},
// min{other}, sin{offset?,scl,mag}, absin{scl,mag}, mod{amount}, loop{time},
// curve{offset,duration|interp}.
//
// Ключи unitParts — id юнита из src/units/*.js; ключи weaponParts — имя оружия
// из src/units/*.js (build.js дописывает parts к юниту и к его оружию).
//
// Спрайты деталей (имя контента + suffix, префикс мода игра добавляет сама):
//   юнит:   sprites/units/fm-<unit><suffix>.png
//   оружие: sprites/units/weapons/<weapon><suffix>.png
//
// Не всё выражается в JSON (подробности — в комментариях у конкретных деталей):
//   * heatProgress = p -> Mathf.absin(Time.time + i * 14f, 7f, 1f) у лезвий
//     anthicus — лямбда; заменено на time.absin(7, 1), поэтому все три лезвия
//     пульсируют в одной фазе (в оригинале — со сдвигом на 14 тиков);
//   * layer = Layer.effect (ShapePart у disrupt-missile) не задан: в JSON это
//     число, а значение Layer.effect зависит от сборки.

const progress = (type, operations) => (operations?.length ? { type, operations } : type);

export const unitParts = {
  // cleroi: 5 «позвонков» вдоль спины.
  // y = 21/4 - 45/4 * i/4, moveX = 21/4 + Mathf.slope(i/4) * 1.25,
  // moveRot = 10 - i * 14, progress = reload.inv().mul(1.3).add(0.1)
  //   .sustain((i/4) * 0.34, 0.14, 0.14)
  cleroi: [0, 1, 2, 3, 4].map((i) => ({
    type: "RegionPart",
    suffix: "-spine",
    mirror: true,
    layerOffset: -0.001,
    y: 5.25 - 2.8125 * i,
    moveX: [5.25, 5.875, 6.5, 5.875, 5.25][i],
    moveRot: 10 - 14 * i,
    progress: progress("reload", [
      { op: "inv" },
      { op: "mul", amount: 1.3 },
      { op: "add", amount: 0.1 },
      { op: "sustain", offset: i * 0.085, grow: 0.14, sustain: 0.14 },
    ]),
  })),

  // anthicus: 3 лезвия на корпусе.
  // x = 2, moveX = 6 + i * 1.9, moveY = 8 - 4 * i, moveRot = 40 - 25 * i,
  // progress = warmup.delay(i * 0.2)
  anthicus: [0, 1, 2].map((i) => ({
    type: "RegionPart",
    suffix: "-blade",
    mirror: true,
    x: 2,
    layerOffset: -0.01,
    heatLayerOffset: 0.005,
    moveX: 6 + i * 1.9,
    moveY: 8 - 4 * i,
    moveRot: 40 - 25 * i,
    heatColor: "8ca9e8", // Pal.techBlue
    progress: i === 0 ? "warmup" : progress("warmup", [{ op: "delay", amount: i * 0.2 }]),
    // оригинал: heatProgress = p -> Mathf.absin(Time.time + i * 14f, 7f, 1f)
    heatProgress: progress("time", [{ op: "absin", scl: 7, mag: 1 }]),
  })),

  // conquer: свечение на корпусе (деталь без анимации)
  conquer: [
    {
      type: "RegionPart",
      suffix: "-glow",
      color: "ff0000",
      blending: "additive",
      layer: -1,
      outline: false,
    },
  ],

  // elude: две «подушки» под корпусом (процедурные, спрайт не нужен)
  elude: [-3, 3].map((y) => ({
    type: "HoverPart",
    x: 3.9,
    y,
    mirror: true,
    radius: 6,
    phase: 90,
    stroke: 2,
    layerOffset: -0.001,
    color: "bf92f9",
  })),

  // obviate: лезвие с дочерней «боковиной»
  obviate: [
    {
      type: "RegionPart",
      suffix: "-blade",
      mirror: true,
      moveRot: -10,
      moveX: -1,
      progress: "warmup",
      moves: [{ progress: "reload", x: 2, y: 1, rot: -5 }],
      children: [
        {
          type: "RegionPart",
          suffix: "-side",
          mirror: true,
          under: true,
          progress: "warmup",
          moveX: 2,
          moveY: -2,
          moves: [{ progress: "reload", x: -2, y: 2, rot: 0 }],
        },
      ],
    },
  ],

  // anthicus-missile: процедурный шлейф-«факел»
  "anthicus-missile": [
    {
      type: "FlarePart",
      radius: 0,
      radiusTo: 35,
      stroke: 3,
      rotation: 45,
      y: -5,
      followRotation: true,
      progress: progress("life", [{ op: "slope" }, { op: "curve", interp: "pow2In" }]),
    },
  ],

  // disrupt-missile: круг (ShapePart) + плавники
  "disrupt-missile": [
    {
      type: "ShapePart",
      circle: true,
      y: -0.25,
      radius: 1.5,
      color: "a393fe", // Pal.suppress
      colorTo: "ffffff",
      progress: progress("life", [{ op: "curve", interp: "pow5In" }]),
      // оригинал: layer = Layer.effect — в JSON это число, поэтому не задаём
    },
    {
      type: "RegionPart",
      suffix: "-fin",
      mirror: true,
      x: 0.75,
      y: -1.5,
      moveY: 1.5,
      moveRot: 32,
      rotation: -6,
      progress: progress("life", [{ op: "mul", amount: 3 }, { op: "curve", interp: "pow5In" }]),
    },
  ],
};

export const weaponParts = {
  // conquer-weapon: свечение, раздвигающиеся створки, тонущие блоки и 3 лезвия
  "conquer-weapon": [
    {
      type: "RegionPart",
      suffix: "-glow",
      color: "ff0000",
      blending: "additive",
      outline: false,
      mirror: false,
    },
    {
      type: "RegionPart",
      suffix: "-sides",
      progress: "warmup",
      mirror: true,
      under: true,
      moveX: 0.75,
      moveY: 0.75,
      moveRot: 82,
      x: 9.25,
      y: 2,
    },
    {
      type: "RegionPart",
      suffix: "-sinks",
      progress: "warmup",
      mirror: true,
      under: true,
      heatColor: "ff1919", // new Color(1f, 0.1f, 0.1f)
      moveX: 4.25,
      moveY: -3.75,
      x: 8,
      y: -8.5,
    },
    {
      type: "RegionPart",
      suffix: "-sinks-heat",
      blending: "additive",
      progress: "warmup",
      mirror: true,
      outline: false,
      color: "ff000000", // new Color(1f, 0f, 0f, 0.5f).a(0f)
      colorTo: "ff000080",
      moveX: 4.25,
      moveY: -3.75,
      x: 8,
      y: -8.5,
    },
    // progress = warmup.delay((3 - i) * 0.3).blend(reload, 0.3)
    // heatProgress = heat.add(0.3).min(warmup)
    ...[1, 2, 3].map((i) => ({
      type: "RegionPart",
      suffix: "-blade",
      mirror: true,
      under: true,
      x: 2.75,
      moveX: 3,
      moveRot: -40 * i,
      layerOffset: -0.002,
      heatColor: "ff1919",
      progress: progress("warmup", [
        { op: "delay", amount: (3 - i) * 0.3 },
        { op: "blend", other: "reload", amount: 0.3 },
      ]),
      heatProgress: progress("heat", [
        { op: "add", amount: 0.3 },
        { op: "min", other: "warmup" },
      ]),
    })),
  ],

  // anthicus-weapon: два лезвия, выезжающих при перезарядке
  "anthicus-weapon": [
    {
      type: "RegionPart",
      suffix: "-blade",
      mirror: true,
      moveRot: -25,
      under: true,
      heatColor: "ff0000",
      moves: [{ progress: "reload", x: 1, y: 0, rot: 0 }],
    },
    {
      type: "RegionPart",
      suffix: "-blade",
      mirror: true,
      moveRot: -50,
      moveY: -2,
      under: true,
      heatColor: "ff0000",
      moves: [
        {
          progress: progress("reload", [{ op: "shorten", amount: 0.5 }]),
          x: 1,
          y: 0,
          rot: -15,
        },
      ],
    },
  ],

  // collaris-weapon: 5 лезвий, раскрывающихся при выстреле
  "collaris-weapon": [0, 1, 2, 3, 4].map((i) => ({
    type: "RegionPart",
    suffix: "-blade",
    under: true,
    layerOffset: -0.001,
    heatColor: "8ca9e8", // Pal.techBlue
    heatProgress: progress("heat", [
      { op: "add", amount: 0.2 },
      { op: "min", other: "warmup" },
    ]),
    progress: progress("warmup", [{ op: "blend", other: "reload", amount: 0.1 }]),
    x: 3.375,
    y: 2.5 - 2 * i,
    moveY: 1 - i,
    moveX: i * 0.3,
    moveRot: -45 - 17 * i,
    moves: [
      {
        // reload.inv().mul(1.8).inv().curve(i / 5, 0.2)
        progress: progress("reload", [
          { op: "inv" },
          { op: "mul", amount: 1.8 },
          { op: "inv" },
          { op: "curve", offset: i / 5, duration: 0.2 },
        ]),
        x: 0,
        y: 0,
        rot: 36,
      },
    ],
  })),

  // disrupt-weapon: одно лезвие
  "disrupt-weapon": [
    {
      type: "RegionPart",
      suffix: "-blade",
      mirror: true,
      under: true,
      x: 1.25,
      y: 0,
      moveRot: -33,
      moveY: -1,
      moveX: -1,
      heatColor: "9c50ff",
      progress: progress("warmup", [{ op: "blend", other: "reload", amount: 0.15 }]),
      heatProgress: "warmup",
    },
  ],
};
