"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import { Separator } from "@/app/_components/ui/separator";
import { Input } from "@/app/_components/ui/input";
import ReinforceEquipmentInfo from "../_components/ReinforceEquipmentInfo";
import ReinforceSetting from "../_components/ReinforceSetting";
import ReinforceResult from "../_components/ReinforceResult";
import { useReinforceStore } from "@/stores/reinforceStore";
import ReinforceMaterials from "../_components/ReinforceMaterials";

export default function ReinforcePage() {
  const {
    currentReinforce,
    goal,
    safetyStepList,
    isWeapon,
    setSimulateResults,
    isEvent,
    protector,
    cube,
    crystal,
  } = useReinforceStore((state) => ({
    currentReinforce: state.currentReinforce,
    goal: state.goal,
    safetyStepList: state.safetyStepList,
    isWeapon: state.isWeapon,
    setSimulateResults: state.setSimulateResults,
    isEvent: state.isEvent,
    protector: state.protector,
    cube: state.cube,
    crystal: state.crystal,
  }));

  const workerRef = useRef<Worker>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [runCount, setRunCount] = useState(100000);

  const onClickRun = () => setIsRunning(true);

  const onClickStop = () => {
    setProgress(0);
    setIsRunning(false);
    workerRef.current?.terminate();
  };

  useEffect(() => {
    if (!isRunning) return;

    workerRef.current = new Worker(new URL("./worker.ts", import.meta.url));
    workerRef.current.onmessage = (
      event: MessageEvent<{
        type: string;
        value: { gold: number; crystal: number; cube: number; destroyCount: number }[] | number;
      }>
    ) => {
      if (event.data.type === "complete") {
        const raw = event.data.value as {
          gold: number;
          crystal: number;
          cube: number;
          destroyCount: number;
        }[];
        const results = raw
          .map((el) => ({
            ...el,
            totalGold:
              el.gold +
              (crystal.enabled ? el.crystal * crystal.price : 0) +
              (cube.enabled ? el.cube * cube.price : 0) +
              (protector.enabled ? el.destroyCount * protector.price : 0),
          }))
          .filter((_, idx) => idx < runCount * 0.99);

        setSimulateResults(results);
        setProgress(0);
        setIsRunning(false);
        workerRef.current?.terminate();
      }
      if (event.data.type === "progress") {
        setProgress(event.data.value as number);
      }
    };

    workerRef.current.postMessage({
      isEvent,
      start: currentReinforce,
      goal,
      safetySteps: new Set(safetyStepList),
      runCount,
      isWeapon,
    });

    return () => {
      workerRef.current?.terminate();
    };
  }, [isRunning]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-1 flex-col gap-4">
      <span className="px-2 text-xl font-bold">증폭 시뮬레이터</span>
      <div className="flex flex-1 flex-col gap-4 lg:flex-row">
        <div className="flex flex-1 flex-col gap-2">
          <ReinforceEquipmentInfo />
          <ReinforceSetting />
          <ReinforceMaterials />
          <div className="flex flex-col items-center gap-4 px-2 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                className="w-[100px]"
                placeholder="시행 횟수"
                defaultValue={runCount}
                min={1_000}
                max={100_000}
                onChange={(e) => setRunCount(Number(e.target.value))}
              />
              <span>회</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="lg"
                onClick={onClickRun}
                disabled={!!progress}
                className="flex-1"
              >
                {progress ? (
                  <div className="flex items-center gap-2">
                    <LoaderCircle className="animate-spin" />
                    <span className="hidden md:block">계산 중...</span>
                    <span>{`${progress}%`}</span>
                  </div>
                ) : (
                  <span>계산하기</span>
                )}
              </Button>
              <Button
                size="lg"
                onClick={onClickStop}
                disabled={!progress}
                className="w-[100px]"
              >
                취소
              </Button>
            </div>
          </div>
        </div>
        <Separator orientation="vertical" className="hidden lg:block" />
        <div className="flex-1">
          <ReinforceResult />
        </div>
      </div>
    </div>
  );
}
