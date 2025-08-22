"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import { Separator } from "@/app/_components/ui/separator";
import { Input } from "@/app/_components/ui/input";
import ReinforceEquipmentInfo from "../_components/ReinforceEquipmentInfo";
import ReinforceSetting from "../_components/ReinforceSetting";
import ReinforceResult from "../_components/ReinforceResult";
import {
  ReinforceSimulateResult,
  useReinforceStore,
} from "@/stores/reinforceStore";
import ReinforceMaterials from "../_components/ReinforceMaterials";

export default function ReinforcePage() {
  const currentReinforce = useReinforceStore((state) => state.currentReinforce);

  const goal = useReinforceStore((state) => state.goal);
  const safetyStepList = useReinforceStore((state) => state.safetyStepList);

  const isWeapon = useReinforceStore((state) => state.isWeapon);

  const protector = useReinforceStore((state) => state.protector);
  const cube = useReinforceStore((state) => state.cube);
  const crystal = useReinforceStore((state) => state.crystal);
  const setResults = useReinforceStore((state) => state.setSimulateResults);
  const isEvent = useReinforceStore((state) => state.isEvent);
  const workerRef = useRef<Worker>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [runCount, setRunCount] = useState(100000);

  const onClickRun = () => {
    setIsRunning(true);
  };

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
        value: ReinforceSimulateResult[] | number;
      }>
    ) => {
      if (event.data.type === "complete") {
        const results: ReinforceSimulateResult[] = (
          event.data.value as ReinforceSimulateResult[]
        )
          .map((el) => {
            let totalGold = el.gold;
            totalGold += !crystal.enabled
              ? 0
              : (el.crystal - crystal.quantity) * crystal.price;
            totalGold += !cube.enabled
              ? 0
              : (el.cube - cube.quantity) * cube.price;
            totalGold += !protector.enabled
              ? 0
              : (el.destroyCount - protector.quantity) * protector.price;
            return { ...el, totalGold };
          })
          .filter((_, idx) => idx < runCount * 0.99);

        setResults(results);
        setProgress(0);
        setIsRunning(false);
        workerRef.current?.terminate();
      }
      if (event.data.type === "progress") {
        setProgress(event.data.value as number);
      }
    };

    workerRef.current?.postMessage({
      isEvent,
      start: currentReinforce,
      goal: goal,
      safetySteps: new Set(safetyStepList),
      runCount: runCount,
      isWeapon,
    });

    return () => {
      workerRef.current?.terminate();
    };
    // eslint-disable-next-line
  }, [isRunning]);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <span className="px-2 text-xl font-bold">증폭 시뮬레이터</span>
      <div className="flex flex-1 flex-col gap-4 lg:flex-row">
        <div className="flex flex-1 flex-col gap-2">
          <ReinforceEquipmentInfo />
          <ReinforceSetting />
          <ReinforceMaterials />
          <div className="flex flex-col  items-center gap-4 px-2 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                className="w-[100px] bg-white dark:bg-black"
                placeholder="시행 횟수"
                defaultValue={runCount}
                min={1_000}
                max={100_000}
                onChange={(e) => {
                  setRunCount(Number(e.target.value));
                }}
              />
              <span>회</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size={"lg"}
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
                size={"lg"}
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
        {/* 조결 총비용 파괴횟수 */}
        <div className="flex-1">
          <ReinforceResult />
        </div>
      </div>
    </div>
  );
}
