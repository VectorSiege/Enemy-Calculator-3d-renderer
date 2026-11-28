import {
  EnemyInternalComponents,
  EnemyLoadoutSpec,
  EnemyMeleeWeaponId,
  EnemyRangedWeaponId,
  EnemyWeaponCatalog,
  EnemyWeaponId,
  EnemyWeaponSpec,
  TargetProfile,
  TargetSilhouette,
} from '../types/ballistics';

/**
 * Authoritative weapon telemetry for hostile units (ranged firearms, ATGM, rocket pods,
 * and dedicated Long Sword / Great Sword / Halberd melee rigs).
 */
export const ENEMY_WEAPONS: Record<
  EnemyRangedWeaponId | EnemyMeleeWeaponId,
  EnemyWeaponSpec
> = {
  enemy_ar: {
    id: 'enemy_ar',
    kind: 'RANGED',
    name: 'Assault Rifle',
    damage: 0.3,
    pellets: 1,
    rpm: 150,
    reloadSec: 4.5,
    magSize: 30,
    recoilPerShotDeg: 1.85,
    baseSpreadDeg: 2.8,
    recoilRecoverPerSec: 3.4,
    projectileSpeed: 68,
    colorHex: 0xffb300,
  },
  enemy_shotgun: {
    id: 'enemy_shotgun',
    kind: 'RANGED',
    name: 'Shotgun',
    damage: 0.6,
    pellets: 15,
    rpm: 100,
    reloadSec: 6.0,
    magSize: 6,
    recoilPerShotDeg: 7.2,
    baseSpreadDeg: 6.4,
    recoilRecoverPerSec: 4.2,
    projectileSpeed: 58,
    colorHex: 0xff6a00,
  },
  enemy_plasma: {
    id: 'enemy_plasma',
    kind: 'RANGED',
    name: 'Plasma Rifle',
    damage: 3,
    pellets: 1,
    rpm: 360,
    reloadSec: 9.0,
    magSize: 2,
    recoilPerShotDeg: 6.8,
    baseSpreadDeg: 2.2,
    recoilRecoverPerSec: 3.0,
    projectileSpeed: 40,
    colorHex: 0x00f0ff,
  },
  enemy_20mm: {
    id: 'enemy_20mm',
    kind: 'RANGED',
    name: '20mm Cannon',
    damage: 2,
    pellets: 1,
    rpm: 140,
    reloadSec: 6.0,
    magSize: 12,
    recoilPerShotDeg: 3.4,
    baseSpreadDeg: 2.6,
    recoilRecoverPerSec: 4.0,
    projectileSpeed: 54,
    colorHex: 0xff4422,
  },
  enemy_atgm: {
    id: 'enemy_atgm',
    kind: 'RANGED',
    name: 'ATGM Launcher',
    damage: 3,
    pellets: 1,
    rpm: 300,
    reloadSec: 6.0,
    magSize: 2,
    recoilPerShotDeg: 3.2,
    baseSpreadDeg: 1.4,
    recoilRecoverPerSec: 3.6,
    projectileSpeed: 32,
    homingTurnRateRad: 1.42,
    colorHex: 0xff2a4b,
  },
  enemy_rocket_pods: {
    id: 'enemy_rocket_pods',
    kind: 'RANGED',
    name: 'Rocket Pods',
    damage: 0.8,
    splashDamage: 1.2,
    pellets: 1,
    rpm: 240,
    reloadSec: 9.0,
    magSize: 24,
    recoilPerShotDeg: 0.55,
    baseSpreadDeg: 2.4,
    recoilRecoverPerSec: 5.5,
    projectileSpeed: 30,
    splashRadiusM: 2.0,
    colorHex: 0xff7b29,
  },
  enemy_long_sword: {
    id: 'enemy_long_sword',
    kind: 'MELEE',
    name: 'Long Sword',
    damage: 6,
    pellets: 1,
    rpm: 165,
    reloadSec: 0,
    magSize: 1,
    recoilPerShotDeg: 0,
    baseSpreadDeg: 0,
    recoilRecoverPerSec: 0,
    projectileSpeed: 0,
    swingDurationSec: 0.36,
    swingStyle: 'LONG_SWORD',
    colorHex: 0xd8dee9,
  },
  enemy_great_sword: {
    id: 'enemy_great_sword',
    kind: 'MELEE',
    name: 'Great Sword',
    damage: 12,
    pellets: 1,
    rpm: 72,
    reloadSec: 0,
    magSize: 1,
    recoilPerShotDeg: 0,
    baseSpreadDeg: 0,
    recoilRecoverPerSec: 0,
    projectileSpeed: 0,
    swingDurationSec: 0.84,
    swingStyle: 'GREAT_SWORD',
    colorHex: 0xffb300,
  },
  enemy_halberd: {
    id: 'enemy_halberd',
    kind: 'MELEE',
    name: 'Halberd',
    damage: 18,
    comboDamages: [18, 26, 42],
    pellets: 1,
    rpm: 112,
    reloadSec: 0,
    magSize: 1,
    recoilPerShotDeg: 0,
    baseSpreadDeg: 0,
    recoilRecoverPerSec: 0,
    projectileSpeed: 0,
    swingDurationSec: 0.52,
    swingStyle: 'HALBERD',
    colorHex: 0x00f0ff,
  },
};

const RANGED_POOL: EnemyRangedWeaponId[] = [
  'enemy_ar',
  'enemy_shotgun',
  'enemy_plasma',
  'enemy_20mm',
];

const MELEE_POOL: EnemyMeleeWeaponId[] = [
  'enemy_long_sword',
  'enemy_great_sword',
  'enemy_halberd',
];

export function cloneEnemyWeapons(): EnemyWeaponCatalog {
  const out = {} as EnemyWeaponCatalog;
  (Object.keys(ENEMY_WEAPONS) as EnemyWeaponId[]).forEach((id) => {
    const spec = ENEMY_WEAPONS[id];
    out[id] = {
      ...spec,
      comboDamages: spec.comboDamages ? [...spec.comboDamages] : undefined,
    };
  });
  return out;
}

export interface ChassisArsenalInfo {
  hasShield: boolean;
  defaultShieldHp: number;
  shieldRoleNote: string;
  rangedWeaponIds: EnemyRangedWeaponId[];
  meleeWeaponIds: EnemyMeleeWeaponId[];
  podWeaponId: EnemyRangedWeaponId | null;
}

/**
 * Describes every weapon, hardpoint pod, and ballistic shield that a given hostile chassis
 * silhouette can deploy with so the Targets tab exposes live-tunable loadout specs.
 */
export function getChassisArsenalInfo(silhouette: TargetSilhouette): ChassisArsenalInfo {
  if (silhouette === 'drone') {
    return {
      hasShield: false,
      defaultShieldHp: 0,
      shieldRoleNote: 'Unshielded aerial chassis',
      rangedWeaponIds: ['enemy_atgm'],
      meleeWeaponIds: [],
      podWeaponId: 'enemy_atgm',
    };
  }
  if (silhouette === 'swarmer') {
    return {
      hasShield: false,
      defaultShieldHp: 0,
      shieldRoleNote: 'Unshielded flanker',
      rangedWeaponIds: ['enemy_ar', 'enemy_shotgun'],
      meleeWeaponIds: [],
      podWeaponId: null,
    };
  }
  if (silhouette === 'mech') {
    return {
      hasShield: false,
      defaultShieldHp: 0,
      shieldRoleNote: 'Unshielded light strider',
      rangedWeaponIds: [...RANGED_POOL],
      meleeWeaponIds: [],
      podWeaponId: null,
    };
  }
  if (silhouette === 'brute') {
    return {
      hasShield: true,
      defaultShieldHp: 185,
      shieldRoleNote: 'Ballistic Shield on 2/3 melee variants + twin shoulder rocket pods',
      rangedWeaponIds: [...RANGED_POOL],
      meleeWeaponIds: [...MELEE_POOL],
      podWeaponId: 'enemy_rocket_pods',
    };
  }
  const defaultShieldHp =
    silhouette === 'tank' ? 320 : silhouette === 'titan' ? 240 : 170;
  return {
    hasShield: true,
    defaultShieldHp,
    shieldRoleNote: 'Heavy Ballistic Shield on melee & ranged vanguard variants (2/3 spawns)',
    rangedWeaponIds: [...RANGED_POOL],
    meleeWeaponIds: [...MELEE_POOL],
    podWeaponId: null,
  };
}

/**
 * Deterministically assigns shields, melee blades, ranged rifles/cannons, ATGM, and Brute rocket pods
 * based on enemy silhouette, spawn index, and optional user-tuned `shieldHpOverride`.
 */
export function getEnemyLoadoutForSpawn(
  silhouette: TargetSilhouette,
  uid: number,
  shieldHpOverride?: number
): EnemyLoadoutSpec {
  const resolveShield = (fallbackHp: number): { hasShield: boolean; shieldMaxHp: number } => {
    const hp =
      shieldHpOverride !== undefined ? Math.max(0, Math.round(shieldHpOverride)) : fallbackHp;
    return { hasShield: hp > 0, shieldMaxHp: hp };
  };

  if (silhouette === 'drone') {
    return {
      hasShield: false,
      shieldMaxHp: 0,
      rangedWeaponId: 'enemy_atgm',
      meleeWeaponId: null,
      rocketPodWeaponId: null,
    };
  }

  if (silhouette === 'mech' || silhouette === 'swarmer') {
    const rangedPick =
      silhouette === 'swarmer'
        ? (uid % 2 === 0 ? 'enemy_ar' : 'enemy_shotgun')
        : RANGED_POOL[uid % RANGED_POOL.length];
    return {
      hasShield: false,
      shieldMaxHp: 0,
      rangedWeaponId: rangedPick,
      meleeWeaponId: null,
      rocketPodWeaponId: null,
    };
  }

  if (silhouette === 'brute') {
    // Brute gets large shields, melee weapons, or ranged weapons PLUS larger shoulder rocket pods
    const variant = uid % 3;
    const shield = variant !== 1 ? resolveShield(185) : { hasShield: false, shieldMaxHp: 0 };
    return {
      hasShield: shield.hasShield,
      shieldMaxHp: shield.shieldMaxHp,
      rangedWeaponId: variant === 1 ? RANGED_POOL[uid % RANGED_POOL.length] : null,
      meleeWeaponId: variant !== 1 ? MELEE_POOL[uid % MELEE_POOL.length] : null,
      rocketPodWeaponId: 'enemy_rocket_pods',
    };
  }

  // exo (Aegis), titan (Chitin Titan), tank (Bastion Juggernaut):
  // get large shields, melee weapons (Long Sword / Great Sword / Halberd), or ranged weapons
  const roleMod = uid % 3;
  if (roleMod === 0) {
    // Shield + Melee vanguard
    const baseHp = silhouette === 'tank' ? 320 : silhouette === 'titan' ? 240 : 170;
    const shield = resolveShield(baseHp);
    return {
      hasShield: shield.hasShield,
      shieldMaxHp: shield.shieldMaxHp,
      rangedWeaponId: null,
      meleeWeaponId: MELEE_POOL[uid % MELEE_POOL.length],
      rocketPodWeaponId: null,
    };
  }
  if (roleMod === 1) {
    // Shield + Ranged heavy trooper
    const baseHp = silhouette === 'tank' ? 300 : silhouette === 'titan' ? 220 : 160;
    const shield = resolveShield(baseHp);
    return {
      hasShield: shield.hasShield,
      shieldMaxHp: shield.shieldMaxHp,
      rangedWeaponId: RANGED_POOL[(uid + 1) % RANGED_POOL.length],
      meleeWeaponId: null,
      rocketPodWeaponId: null,
    };
  }
  // Unshielded heavy weapon / two-handed melee bruiser
  const useRanged = uid % 2 === 0;
  return {
    hasShield: false,
    shieldMaxHp: 0,
    rangedWeaponId: useRanged ? RANGED_POOL[(uid + 2) % RANGED_POOL.length] : null,
    meleeWeaponId: useRanged ? null : MELEE_POOL[(uid + 1) % MELEE_POOL.length],
    rocketPodWeaponId: null,
  };
}

/** Initializes internal sub-components scaled to the enemy profile's HP and armor. */
export function buildInitialEnemyComponents(
  profile: TargetProfile,
  totalHpOverride?: number
): EnemyInternalComponents {
  const hp = Math.max(20, totalHpOverride ?? profile.defaultHp);
  const armorMult = Math.max(0.05, profile.torsoMultiplier);
  // Power supply health = 12.5% of total HP divided by armor multiplier
  const psMax = Math.max(1, Math.round((hp * 0.125) / armorMult));
  const batMax = Math.max(24, Math.round(hp * 0.22));
  const lensMax = Math.max(18, Math.round(hp * 0.14));
  const mechMax = Math.max(26, Math.round(hp * 0.22));

  // Limbs (arms & legs) each carry 20% of total HP
  const limbMax = Math.max(1, Math.round(hp * 0.2));
  // Head health = 25% of total HP divided by armor multiplier, capped at 75% of total HP
  const headMax = Math.max(
    1,
    Math.min(Math.round(hp * 0.75), Math.round((hp * 0.25) / armorMult))
  );

  const capHead = Math.max(20, Math.round(hp * 0.16));
  const capTorso = Math.max(32, Math.round(hp * 0.26));
  const capArm = limbMax;
  const capLeg = limbMax;

  const siphonPool: EnemyInternalComponents['batterySiphonTarget'][] = [
    'leftArm',
    'rightArm',
    'leftLeg',
    'rightLeg',
    'torso',
    'head',
  ];

  return {
    powerSupplyHp: psMax,
    powerSupplyMaxHp: psMax,
    powerSupplyExploded: false,
    batteryHp: batMax,
    batteryMaxHp: batMax,
    batteryExploded: false,
    batterySiphonTarget:
      siphonPool[Math.floor(Math.random() * siphonPool.length)] ?? 'torso',
    viewingLensHp: lensMax,
    viewingLensMaxHp: lensMax,
    mechanismsHp: mechMax,
    mechanismsMaxHp: mechMax,
    capacitors: {
      head: capHead,
      torso: capTorso,
      leftArm: capArm,
      rightArm: capArm,
      leftLeg: capLeg,
      rightLeg: capLeg,
    },
    capacitorsMax: {
      head: capHead,
      torso: capTorso,
      leftArm: capArm,
      rightArm: capArm,
      leftLeg: capLeg,
      rightLeg: capLeg,
    },
    headHp: headMax,
    headMaxHp: headMax,
    headExploded: false,
    limbHp: {
      leftArm: limbMax,
      rightArm: limbMax,
      leftLeg: limbMax,
      rightLeg: limbMax,
    },
    limbMaxHp: {
      leftArm: limbMax,
      rightArm: limbMax,
      leftLeg: limbMax,
      rightLeg: limbMax,
    },
    armsDestroyed: {
      leftArm: false,
      rightArm: false,
    },
    atgmHp: Math.max(1, Math.round(profile.atgmPodHp ?? 90)),
    atgmMaxHp: Math.max(1, Math.round(profile.atgmPodHp ?? 90)),
    atgmDestroyed: false,
    rocketPodHp: Math.max(1, Math.round(profile.rocketPodHp ?? 120)),
    rocketPodMaxHp: Math.max(1, Math.round(profile.rocketPodHp ?? 120)),
    rocketPodDestroyed: false,
    regionHits: {
      head: 0,
      torso: 0,
      leftArm: 0,
      rightArm: 0,
      leftLeg: 0,
      rightLeg: 0,
      shield: 0,
    },
  };
}
