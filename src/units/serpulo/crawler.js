// Serpulo, ветка «Crawler»: юнит-смертник, который бежит к цели и подрывает себя.
//
// Источник: Anuken/Mindustry v160.8, core/src/mindustry/content/UnitTypes.java.
// В ванильном порядке идёт после Reign, хотя это отдельная линия развития.

export default [
  {
    id: "crawler",
    displayName: "Crawler",
    description:
      "Moves toward enemy targets and self-destructs, causing a large explosion.",
    descriptionRu:
      "Бежит к вражеским целям и подрывает себя, нанося большой урон по площади.",
    type: "mech",
    controller: "SuicideAI",
    speed: 1,
    hitSize: 8,
    health: 150,
    range: 40,
    mechSideSway: 0.25,
    // crawler игнорирует постройки, под которыми можно стоять
    targetUnderBlocks: false,
    weapons: [
      {
        // Один общий «выстрел» без спрайта: crawler — юнит-смертник,
        // урон наносится взрывом при гибели.
        shootOnDeath: true,
        reload: 24,
        shootCone: 180,
        mirror: false,
        x: 0,
        shootY: 0,
        bullet: {
          type: "BulletType",
          collidesTiles: false,
          collides: false,
          rangeOverride: 25,
          speed: 0,
          instantDisappear: true,
          splashDamage: 80,
          splashDamageRadius: 44,
          buildingDamageMultiplier: 0.68,
          killShooter: true,
          hittable: false,
          collidesAir: true,
        },
      },
    ],
  },
];
