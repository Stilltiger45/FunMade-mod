// Tecta — Erekir, ветка «mechs» (шагоходы / мехи).
// Перенос из Mindustry v160.8: core/src/mindustry/content/UnitTypes.java.
//
// Файл самодостаточный: все эффекты, цвета, части и снаряды прописаны здесь,
// внешних импортов нет — можно скопировать его в свой мод целиком.
// Мета-поля (id, displayName, description, descriptionRu) в игру не попадают:
// из id получается имя файла контента (fm-…), тексты уходят в bundles/.
//
// Спрайты юнита: sprites/units/erekir/mechs/tecta/ (имя файла = fm-tecta.png и fm-tecta-*.png).
// 1 tick = 1/60 c, tilesize = 8 world units, дистанция = lifetime * speed.
export default {
  "id": "tecta",
  "displayName": "Tecta",
  "description": "Fires homing plasma missiles at enemy targets. Protects itself with a directional shield. Can step over most terrain.",
  "descriptionRu": "Стреляет самонаводящимися плазменными ракетами и прикрывается направленным щитом. Переступает большинство препятствий.",
  "sprite": "sprites/units/erekir/mechs/tecta/fm-tecta.png",
  "template": "ErekirUnitType",
  "type": "legs",
  "drag": 0.1,
  "speed": 0.6,
  "hitSize": 30,
  "health": 6500,
  "armor": 5,
  "lockLegBase": true,
  "legContinuousMove": true,
  "legGroupSize": 3,
  "legStraightness": 0.4,
  "baseLegStraightness": 0.5,
  "legMaxLength": 1.3,
  "rotateSpeed": 2.1,
  "legCount": 6,
  "legLength": 15,
  "legForwardScl": 0.45,
  "legMoveSpace": 1.4,
  "rippleScale": 2,
  "stepShake": 0.5,
  "legExtension": -5,
  "legBaseOffset": 5,
  "legSplashDamage": 32,
  "legSplashRange": 30,
  "drownTimeMultiplier": 0.5,
  "hovering": true,
  "shadowElevation": 0.4,
  "abilities": [
    {
      "type": "ShieldArcAbility",
      "region": "tecta-shield",
      "radius": 45,
      "angle": 82,
      "regen": 0.75,
      "cooldown": 480,
      "max": 2500,
      "y": -20,
      "width": 8,
      "whenShooting": false,
      "chanceDeflect": 1
    }
  ],
  "weapons": [
    {
      "name": "fm-tecta-weapon",
      "mirror": true,
      "top": false,
      "x": 15.5,
      "y": 1,
      "shootY": 11.75,
      "recoil": 3,
      "reload": 40,
      "shake": 3,
      "cooldownTime": 40,
      "shoot": {
        "shots": 3
      },
      "inaccuracy": 3,
      "velocityRnd": 0.33,
      "bullet": {
        "type": "MissileBulletType",
        "speed": 4.2,
        "damage": 51,
        "homingPower": 0.2,
        "weaveMag": 4,
        "weaveScale": 4,
        "lifetime": 55,
        "splashDamage": 60,
        "splashDamageRadius": 30,
        "width": 10,
        "height": 10,
        "shootEffect": "shootBig2",
        "smokeEffect": "shootSmokeTitan",
        "frontColor": "ffffff",
        "lightColor": "8ca9e8",
        "trailColor": "8ca9e8",
        "backColor": "8ca9e8",
        "lightRadius": 40,
        "lightOpacity": 0.7,
        "trailWidth": 2.8,
        "trailLength": 20,
        "despawnSound": "explosionDull",
        "hitEffect": {
          "type": "ExplosionEffect",
          "lifetime": 20,
          "waveStroke": 2,
          "waveColor": "8ca9e8",
          "sparkColor": "8ca9e8",
          "waveRad": 12,
          "smokeSize": 0,
          "smokeSizeBase": 0,
          "sparks": 10,
          "sparkRad": 35,
          "sparkLen": 4,
          "sparkStroke": 1.5
        }
      },
      "shootSound": "shootMalign",
      "heatColor": "ff0000"
    }
  ],
  "stepSound": "walkerStep"
};
