"use client";

import ItemIcon from "@/app/_components/ItemIcon";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Input } from "@/app/_components/ui/input";
import { Label } from "@/app/_components/ui/label";
import {
  ReinforceMaterialInfo,
  useReinforceStore,
} from "@/stores/reinforceStore";
import { ChangeEvent, useCallback } from "react";
type ReinforceMaterialState = [
  ReinforceMaterialInfo,
  (state: ReinforceMaterialInfo) => void,
];
export default function ReinforceMaterials() {
  const protector = useReinforceStore((state) => state.protector);
  const setProtector = useReinforceStore((state) => state.setProtector);
  const cube = useReinforceStore((state) => state.cube);
  const setCube = useReinforceStore((state) => state.setCube);
  const crystal = useReinforceStore((state) => state.crystal);
  const setCrystal = useReinforceStore((state) => state.setCrystal);
  const protectorState: ReinforceMaterialState = [protector, setProtector];
  const cubeState: ReinforceMaterialState = [cube, setCube];
  const crystalState: ReinforceMaterialState = [crystal, setCrystal];
  const onChangeMaterialInfo = useCallback(
    (
      setStateAction: (typeof protectorState)[1],
      state: ReinforceMaterialInfo,
      key: "price" | "quantity"
    ) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        setStateAction({
          ...state,
          [key]: Number(e.target.value),
        });
      },
    []
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">재료 아이템 정보</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {[protectorState, cubeState, crystalState].map(
          ([state, setStateAction]) => (
            <div className="flex items-end gap-2" key={state.itemId}>
              <ItemIcon itemId={state.itemId} className="h-8 w-8" />
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label>보유 수량</Label>
                <Input
                  type="number"
                  min={0}
                  disabled={!state.enabled}
                  defaultValue={state.quantity}
                  onChange={onChangeMaterialInfo(
                    setStateAction,
                    state,
                    "quantity"
                  )}
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label>가격</Label>
                <Input
                  type="number"
                  min={0}
                  disabled={!state.enabled}
                  defaultValue={state.price}
                  onChange={onChangeMaterialInfo(
                    setStateAction,
                    state,
                    "price"
                  )}
                />
              </div>
            </div>
          )
        )}
      </CardContent>
    </Card>
  );
}
