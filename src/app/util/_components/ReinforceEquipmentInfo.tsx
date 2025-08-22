"use client";

import { ChangeEvent, useCallback } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Label } from "@/app/_components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { Input } from "@/app/_components/ui/input";
import { useReinforceStore } from "@/stores/reinforceStore";

export default function ReinforceEquipmentInfo() {
  const currentReinforce = useReinforceStore((state) => state.currentReinforce);
  const setCurrentReinforce = useReinforceStore(
    (state) => state.setCurrentReinforce
  );

  const isWeapon = useReinforceStore((state) => state.isWeapon);
  const setIsWeapon = useReinforceStore((state) => state.setIsWeapon);

  const onChangeCurrentReinforce = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setCurrentReinforce(Number(e.target.value));
    },
    [setCurrentReinforce]
  );

  const onChangeSlot = useCallback(
    (e: string) => setIsWeapon(e === "weapon"),
    [setIsWeapon]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">장비 정보</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-start gap-2 sm:flex-row">
          <div className="grid w-full min-w-[170px] max-w-sm items-center gap-1.5">
            <Label>장비 부위</Label>
            <Select
              value={isWeapon ? "weapon" : "etc"}
              onValueChange={onChangeSlot}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weapon">무기</SelectItem>
                <SelectItem value="etc">방어구/악세/특수장비</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label>현재 증폭 수치</Label>
            <Input
              type="number"
              defaultValue={currentReinforce}
              min={0}
              max={14}
              onChange={onChangeCurrentReinforce}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
