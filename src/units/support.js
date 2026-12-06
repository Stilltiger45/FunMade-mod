// Вспомогательные юниты Serpulo (Mono, Poly, Mega, Quad, Oct).
//
// Источник: Anuken/Mindustry v160.8, core/src/mindustry/content/UnitTypes.java
// (регионы "air support" и конец "air attack" для Quad/Oct).
//
// Особенности:
//   mineTier / mineSpeed  — юнит сам добывает ресурсы (1 = медь/свинец, 2 = титан, 3 = торий)
//   buildSpeed            — скорость строительства
//   payloadCapacity       — сколько блоков может нести (tilePayload = 64 = 1 блок 8x8)
//   type: "payload"       — юнит с Payloadc (хват, перенос блоков и юнитов)
//   abilities             — поле регенерации щита / починки союзников

export default [
  {
    id: "mono",
    displayName: "Mono",
    description: "Automatically mines copper and lead, depositing it into the core.",
    descriptionRu: "Самостоятельно добывает медь и свинец и относит их в ядро.",
    type: "flying",
    flying: true,
    drag: 0.06,
    accel: 0.12,
    speed: 1.5,
    health: 100,
    engineSize: 1.8,
    engineOffset: 5.7,
    range: 50,
    isEnemy: false,
    mineTier: 1,
    mineSpeed: 2.5,
  },

  {
    id: "poly",
    displayName: "Poly",
    description:
      "Automatically rebuilds destroyed structures and assists other units in construction.",
    descriptionRu:
      "Восстанавливает разрушенные постройки и помогает другим юнитам строить.",
    type: "flying",
    flying: true,
    drag: 0.05,
    speed: 2.6,
    rotateSpeed: 15,
    accel: 0.1,
    range: 130,
    health: 400,
    buildSpeed: 0.4,
    engineOffset: 6.5,
    hitSize: 9,
    lowAltitude: true,
    mineTier: 2,
    mineSpeed: 3.5,
    abilities: [
      { type: "RepairFieldAbility", amount: 5, reload: 480, range: 50 },
    ],
    weapons: [
      {
        name: "poly-weapon",
        top: false,
        y: -2.5,
        x: 3.75,
        reload: 30,
        recoil: 2,
        velocityRnd: 0.5,
        inaccuracy: 15,
        alternate: true,
        bullet: {
          type: "MissileBulletType",
          speed: 4,
          damage: 12,
          homingPower: 0.08,
          weaveMag: 4,
          weaveScale: 4,
          lifetime: 50,
          scaleKeepVelocity: true,
          healPercent: 5.5,
          collidesTeam: true,
        },
      },
    ],
  },

  {
    id: "mega",
    displayName: "Mega",
    description:
      "Automatically repairs damaged structures. Capable of carrying blocks and small ground units.",
    descriptionRu:
      "Ремонтирует повреждённые постройки. Может переносить блоки и небольших наземных юнитов.",
    type: "payload",
    flying: true,
    mineTier: 3,
    mineSpeed: 4,
    health: 460,
    armor: 3,
    speed: 2.5,
    accel: 0.06,
    drag: 0.017,
    lowAltitude: true,
    engineOffset: 10.5,
    faceTarget: false,
    hitSize: 16.05,
    engineSize: 3,
    payloadCapacity: 256,
    buildSpeed: 2.6,
    isEnemy: false,
    weapons: [
      {
        name: "heal-weapon-mount",
        reload: 24,
        x: 8,
        y: -6,
        rotate: true,
        bullet: {
          type: "LaserBoltBulletType",
          speed: 5.2,
          damage: 10,
          lifetime: 35,
          healPercent: 5.5,
          collidesTeam: true,
        },
      },
      {
        name: "heal-weapon-mount",
        reload: 15,
        x: 4,
        y: 5,
        rotate: true,
        bullet: {
          type: "LaserBoltBulletType",
          speed: 5.2,
          damage: 8,
          lifetime: 35,
          healPercent: 3,
          collidesTeam: true,
        },
      },
    ],
  },

  {
    id: "quad",
    displayName: "Quad",
    description:
      "Drops plasma bombs on ground targets, repairing allied structures and damaging enemy ground targets. Capable of carrying medium-sized ground units.",
    descriptionRu:
      "Сбрасывает плазменные бомбы: лечит союзные постройки и жжёт наземных врагов. Может переносить средних наземных юнитов.",
    type: "payload",
    armor: 10,
    health: 6000,
    speed: 1.2,
    rotateSpeed: 2,
    accel: 0.05,
    drag: 0.017,
    flying: true,
    autoDropBombs: true,
    circleTarget: true,
    engineOffset: 13,
    engineSize: 7,
    faceTarget: false,
    hitSize: 36,
    payloadCapacity: 576,
    buildSpeed: 2.5,
    buildBeamOffset: 23,
    range: 140,
    targetAir: false,
    targetFlags: ["battery", "factory"],
    weapons: [
      {
        // Бомба падает вниз (x = y = 0, ignoreRotation, speed 0),
        // поэтому попадает только по земле и лечит союзные постройки.
        x: 0,
        y: 0,
        mirror: false,
        reload: 55,
        minShootVelocity: 0.01,
        // ignoreRotation/shootCone — поля Weapon, а не пули
        ignoreRotation: true,
        shootCone: 180,
        bullet: {
          type: "BasicBulletType",
          sprite: "large-bomb",
          width: 30,
          height: 30,
          maxRange: 30,
          collidesAir: false,
          collides: false,
          lifetime: 70,
          keepVelocity: false,
          spin: 2,
          shrinkX: 0.7,
          shrinkY: 0.7,
          speed: 0,
          healPercent: 15,
          splashDamage: 220,
          splashDamageRadius: 80,
          damage: 154,
        },
      },
    ],
  },

  {
    id: "oct",
    displayName: "Oct",
    description:
      "Protects nearby allies with a regenerating shield. Capable of carrying most ground units.",
    descriptionRu:
      "Прикрывает союзников восстанавливающимся щитом. Может переносить почти любых наземных юнитов.",
    type: "payload",
    controller: "DefenderAI",
    armor: 20,
    health: 24000,
    speed: 0.8,
    rotateSpeed: 1,
    accel: 0.04,
    drag: 0.018,
    flying: true,
    engineOffset: 46,
    engineSize: 7.8,
    faceTarget: false,
    hitSize: 66,
    payloadCapacity: 1936,
    buildSpeed: 4,
    drawShields: false,
    lowAltitude: true,
    buildBeamOffset: 43,
    abilities: [
      { type: "ForceFieldAbility", radius: 140, regen: 4, max: 7000, cooldown: 480, sides: 8, rotation: 0 },
      { type: "RepairFieldAbility", amount: 130, reload: 120, range: 140 },
    ],
  },
];
