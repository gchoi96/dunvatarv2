import { reinforceSimulation } from "@/lib/reinforce";

interface SimulationData {
  isEvent: boolean;
  start: number;
  goal: number;
  safetySteps: Set<number>;
  runCount: number;
  isWeapon: boolean;
}

self.onmessage = (e: MessageEvent<SimulationData>) => {
  const { start, goal, safetySteps, runCount, isEvent, isWeapon } = e.data;
  const results = [];
  for (let i = 0; i < runCount; i++) {
    const temp = reinforceSimulation(
      start,
      goal,
      safetySteps,
      isEvent,
      isWeapon
    );

    results.push(temp);
    if (i % Math.floor(runCount / 100) === 0) {
      self.postMessage({
        type: "progress",
        value: Math.floor((i / runCount) * 100),
      });
    }
  }
  self.postMessage({ type: "complete", value: results });
};

export {};
