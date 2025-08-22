import { reinforceCost, reinforceSuccessRate } from "./constants";

const getDefaultCount = () => ({
  gold: 0,
  crystal: 0,
  cube: 0,
  destroyCount: 0,
});

const calcDefaultCost = (step: number, isWeapon: boolean) => {
  return {
    gold: isWeapon ? reinforceCost.weapon : reinforceCost.default,
    cube: reinforceCost.cubePerStep * step,
    crystal: 0,
  };
};

const calcSafetyCost = (step: number, isWeapon: boolean) => {
  const info = isWeapon
    ? reinforceSuccessRate[step].safetyCost?.weapon
    : reinforceSuccessRate[step].safetyCost;
  return {
    gold: info?.gold || 0,
    crystal: info?.crystal || 0,
    cube: 0,
  };
};

const calcCost = (step: number, isSafetyStep: boolean, isWeapon: boolean) => {
  return isSafetyStep
    ? calcSafetyCost(step, isWeapon)
    : calcDefaultCost(step, isWeapon);
};

const getSafetyRate = (step: number, isEvent = false, failCount = 0) => {
  if (isEvent) {
    if (step < 8) return 100;
  }
  const info = reinforceSuccessRate[step];
  return info.safetyRate + info.correction * failCount + (isEvent ? 10 : 0);
};

const getDefaultRate = (step: number) => {
  const info = reinforceSuccessRate[step];
  return info.defaultRate;
};

const getRate = (
  step: number,
  isSafetyStep: boolean,
  isEvent = false,
  failCount = 0
) => {
  if (isSafetyStep) {
    return getSafetyRate(step, isEvent, failCount);
  }
  return getDefaultRate(step);
};

const exec = (rate: number) => {
  return Math.random() * 100 < rate;
};

const getDecreasedStageOnFailure = (step: number) => {
  if (step < 4) {
    return step;
  }

  if (step < 7) {
    return step - 1;
  }

  if (step < 10) {
    return step - 3;
  }

  return step;
};

export const reinforceSimulation = (
  start: number,
  goal: number,
  safetySteps: Set<number>,
  isEvent = false,
  isWeapon = false
) => {
  let failCount = 0;
  let currentStep = start;
  const count = getDefaultCount();

  while (currentStep < goal) {
    const targetStep = currentStep + 1;
    const isSafetyStep = safetySteps.has(targetStep);
    const cost = calcCost(targetStep, isSafetyStep, isWeapon);

    count.crystal += cost.crystal || 0;
    count.gold += cost.gold || 0;
    count.cube += cost.cube;

    const rate = getRate(targetStep, isSafetyStep, isEvent, failCount);
    const result = exec(rate);

    if (result) {
      failCount = 0;
      currentStep += 1;
      continue;
    }

    if (isSafetyStep) {
      failCount++;
      continue;
    }

    failCount = 0;

    if (targetStep > 10) {
      currentStep = 0;
      count.destroyCount += 1;
      continue;
    }

    currentStep = getDecreasedStageOnFailure(currentStep);
  }

  return count;
};
