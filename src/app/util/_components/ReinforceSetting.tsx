"use client";

import { useEffect } from "react";
import { safetyTargetSteps } from "@/lib/constants";

import { Checkbox } from "@/app/_components/ui/checkbox";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Label } from "@/app/_components/ui/label";
import { CheckedState } from "@radix-ui/react-checkbox";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/app/_components/ui/toggle-group";
import {
  ReinforceMaterialInfo,
  useReinforceStore,
} from "@/stores/reinforceStore";

export default function ReinforceSetting() {
  const goal = useReinforceStore((state) => state.goal);
  const setGoal = useReinforceStore((state) => state.setGoal);
  const currentReinforce = useReinforceStore((state) => state.currentReinforce);
  const safetyStepList = useReinforceStore((state) => state.safetyStepList);
  const setSafetyStepList = useReinforceStore(
    (state) => state.setSafetyStepList
  );
  const protector = useReinforceStore((state) => state.protector);
  const setProtector = useReinforceStore((state) => state.setProtector);
  const cube = useReinforceStore((state) => state.cube);
  const setCube = useReinforceStore((state) => state.setCube);
  const crystal = useReinforceStore((state) => state.crystal);
  const setCrystal = useReinforceStore((state) => state.setCrystal);
  const isEvent = useReinforceStore((state) => state.isEvent);
  const setIsEvent = useReinforceStore((state) => state.setIsEvent);
  const onSelectGoal = (e: string) => {
    setGoal(Number(e));
  };

  const onSelectSafety = (e: string[]) => {
    setSafetyStepList(e.map(Number));
  };

  const onClickSelectAll = () => {
    setSafetyStepList(safetyTargetSteps);
  };

  const onClickRemoveAll = () => {
    setSafetyStepList([]);
  };

  const onChangeCheckedState =
    (setStateAction: typeof setProtector, state: ReinforceMaterialInfo) =>
    (e: CheckedState) => {
      setStateAction({ ...state, enabled: e as boolean });
    };

  useEffect(() => {
    if (goal <= currentReinforce) {
      setGoal(currentReinforce + 1);
    }
  }, [currentReinforce, goal, setGoal]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">상세 설정</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6">
        <div className="flex w-full flex-col gap-1.5">
          <Label>목표 단계</Label>
          <ToggleGroup
            type="single"
            variant="outline"
            className="flex flex-wrap w-full"
            value={goal + ""}
            onValueChange={onSelectGoal}
          >
            {[7, 8, 9, 10, 11, 12, 13, 14, 15].map((el) => (
              <ToggleGroupItem
                value={el + ""}
                key={`reinforce_step_${el}`}
                className="h-auto min-h-0 min-w-0 flex-1 px-2 py-1 text-xs w-full"
                disabled={currentReinforce >= el}
              >
                +{el}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="flex w-full flex-col gap-1.5">
          <div className="flex justify-between text-xs">
            <Label>안전 증폭</Label>
            <span
              className="cursor-pointer text-xs"
              onClick={
                safetyStepList.length === 0
                  ? onClickSelectAll
                  : onClickRemoveAll
              }
            >
              {safetyStepList.length === 0 ? "전체 선택" : "전체 해제"}
            </span>
          </div>
          <ToggleGroup
            type="multiple"
            variant="outline"
            className="flex flex-wrap w-full"
            value={safetyStepList.map((el: number) => el + "")}
            onValueChange={onSelectSafety}
          >
            {safetyTargetSteps.map((el) => (
              <ToggleGroupItem
                value={el + ""}
                key={`safety_step_${el}`}
                className="h-auto min-h-0 min-w-0 flex-1 px-2 py-1 text-xs"
              >
                +{el + ""}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="flex w-full flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              defaultChecked={isEvent}
              onCheckedChange={(e) => setIsEvent(e as boolean)}
            />
            <label className="text-sm">증폭 이벤트</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              defaultChecked={protector.enabled}
              onCheckedChange={onChangeCheckedState(setProtector, protector)}
            />
            <label className="text-sm">증폭보호권 구매</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              defaultChecked={crystal.enabled}
              onCheckedChange={onChangeCheckedState(setCrystal, crystal)}
            />
            <label className="text-sm">조화의 결정체 구매</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              defaultChecked={cube.enabled}
              onCheckedChange={onChangeCheckedState(setCube, cube)}
            />
            <label className="text-sm">무색 큐브 조각 구매</label>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
