// Job progression system
export const JOB_PROGRESSION = {
  warrior: {
    job1: {
      name: 'Warrior',
      levelRequired: 1,
      statBonus: { hp: 100, mp: 20, atk: 15, def: 10, 敏捷: 8, int: 5 }
    },
    job2: {
      name: 'Knight',
      levelRequired: 20,
      statBonus: { hp: 150, mp: 30, atk: 25, def: 20, 敏捷: 12, int: 10 },
      newSkill: 'Shield Bash'
    },
    job3: {
      name: 'Crusader',
      levelRequired: 40,
      statBonus: { hp: 250, mp: 50, atk: 40, def: 35, 敏捷: 18, int: 15 },
      newSkill: 'Holy Cross'
    }
  },
  mage: {
    job1: {
      name: 'Mage',
      levelRequired: 1,
      statBonus: { hp: 70, mp: 80, atk: 8, def: 5, 敏捷: 10, int: 20 }
    },
    job2: {
      name: 'Wizard',
      levelRequired: 20,
      statBonus: { hp: 100, mp: 150, atk: 15, def: 8, 敏捷: 15, int: 35 },
      newSkill: 'Meteor Storm'
    },
    job3: {
      name: 'Archmage',
      levelRequired: 40,
      statBonus: { hp: 150, mp: 250, atk: 25, def: 15, 敏捷: 20, int: 55 },
      newSkill: 'Ancient Wisdom'
    }
  },
  rogue: {
    job1: {
      name: 'Rogue',
      levelRequired: 1,
      statBonus: { hp: 80, mp: 40, atk: 12, def: 7, 敏捷: 18, int: 10 }
    },
    job2: {
      name: 'Assassin',
      levelRequired: 20,
      statBonus: { hp: 120, mp: 60, atk: 22, def: 12, 敏捷: 30, int: 15 },
      newSkill: 'Stealth Strike'
    },
    job3: {
      name: 'Shadow Master',
      levelRequired: 40,
      statBonus: { hp: 180, mp: 100, atk: 38, def: 20, 敏捷: 48, int: 25 },
      newSkill: 'Death Mark'
    }
  },
  cleric: {
    job1: {
      name: 'Cleric',
      levelRequired: 1,
      statBonus: { hp: 90, mp: 60, atk: 6, def: 8, 敏捷: 6, int: 15 }
    },
    job2: {
      name: 'Priest',
      levelRequired: 20,
      statBonus: { hp: 130, mp: 120, atk: 10, def: 15, 敏捷: 10, int: 30 },
      newSkill: 'Mass Heal'
    },
    job3: {
      name: 'High Priest',
      levelRequired: 40,
      statBonus: { hp: 200, mp: 200, atk: 18, def: 28, 敏捷: 15, int: 50 },
      newSkill: 'Resurrection'
    }
  },
  ranger: {
    job1: {
      name: 'Ranger',
      levelRequired: 1,
      statBonus: { hp: 85, mp: 35, atk: 10, def: 9, 敏捷: 16, int: 12 }
    },
    job2: {
      name: 'Hunter',
      levelRequired: 20,
      statBonus: { hp: 125, mp: 70, atk: 20, def: 15, 敏捷: 28, int: 18 },
      newSkill: 'Trap Master'
    },
    job3: {
      name: 'Sniper',
      levelRequired: 40,
      statBonus: { hp: 190, mp: 110, atk: 35, def: 22, 敏捷: 45, int: 30 },
      newSkill: 'Eagle Eye'
    }
  }
};

// XP requirements for each level
export const getXPForLevel = (level) => {
  return Math.floor(100 * Math.pow(1.15, level - 1));
};

// Calculate total XP needed to reach target level from current level
export const getTotalXPNeeded = (currentLevel, targetLevel) => {
  let total = 0;
  for (let i = currentLevel; i < targetLevel; i++) {
    total += getXPForLevel(i);
  }
  return total;
};

// Get current job tier based on level
export const getJobTier = (jobId, level) => {
  const progression = JOB_PROGRESSION[jobId];
  if (!progression) return null;
  
  if (level >= progression.job3.levelRequired) {
    return { tier: 3, ...progression.job3 };
  } else if (level >= progression.job2.levelRequired) {
    return { tier: 2, ...progression.job2 };
  } else {
    return { tier: 1, ...progression.job1 };
  }
};

// Get next job tier requirements
export const getNextJobTier = (jobId, currentLevel) => {
  const progression = JOB_PROGRESSION[jobId];
  if (!progression) return null;
  
  if (currentLevel < progression.job2.levelRequired) {
    return { tier: 2, ...progression.job2, xpNeeded: getXPForLevel(currentLevel) };
  } else if (currentLevel < progression.job3.levelRequired) {
    return { tier: 3, ...progression.job3, xpNeeded: getXPForLevel(currentLevel) };
  }
  return null; // Max tier reached
};
