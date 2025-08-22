import { useMemo } from "react";

import { formatNumberWithUnits } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import ReinforceChart from "./ReinforceChart";
import { useReinforceStore } from "@/stores/reinforceStore";

export type ChartDataKey =
  | "totalGold"
  | "gold"
  | "crystal"
  | "cube"
  | "destroyCount";

interface Props {
  chartKey: ChartDataKey;
  title: string;
  unit: string;
}

export default function ReinforceChartCard({ chartKey, unit, title }: Props) {
  const results = useReinforceStore((state) => state.simulateResults);

  const data = useMemo(() => {
    if (results.length < 1) return [];
    const sorted = [...results].sort((a, b) => a[chartKey]! - b[chartKey]!);
    const scaleString = String(
      Math.ceil(sorted[sorted.length - 1][chartKey]! / 30)
    );
    const scale = Number(scaleString[0].padEnd(scaleString.length, "0"));
    const data: { min: number; max: number; values: number[] }[] = [];
    if (scale === 1) {
      data.push({ min: 0, max: 0, values: [] });
      for (let i = 0; i < sorted.length; i++) {
        const result = sorted[i];
        if (result[chartKey]! === data[data.length - 1].max) {
          data[data.length - 1].values.push(result[chartKey]);
          continue;
        }
        const next = data[data.length - 1].max + scale;
        data.push({ min: next, max: next, values: [] });
        i--;
      }
    } else {
      data.push({ min: 0, max: scale, values: [] });
      for (let i = 0; i < sorted.length; i++) {
        const result = sorted[i];
        if (result[chartKey]! <= data[data.length - 1].max) {
          data[data.length - 1].values.push(result[chartKey]!);
          continue;
        }
        data.push({
          min: data[data.length - 1].max,
          max: data[data.length - 1].max + scale,
          values: [],
        });
        i--;
      }
    }

    return data.map((el) => ({
      ...el,
      count: el.values.length,
      percent: (() => {
        if (!el.values.length) {
          return -1;
        }
        const index = sorted.findLastIndex(
          (_el) => _el[chartKey] === el.values[el.values.length - 1]
        );
        if (index === -1) return 100;
        const percentile = (index / sorted.length) * 100;
        return percentile;
      })(),
    }));
  }, [results, chartKey]);

  const average = useMemo<number>(() => {
    return (
      results.reduce<number>(
        (acc: number, cur) => acc + (cur[chartKey] || 0),
        0
      ) / results.length
    );
  }, [results, chartKey]);

  return data.length && data[data.length - 1].max ? (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-center text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center px-2 py-2">
        <ReinforceChart
          data={data}
          chartConfig={{
            [title]: {
              label: title,
              color: "#FFFFFF",
            },
          }}
          className="w-[300px] min-[440px]:w-full"
        />
        <div className="flex flex-col gap-2 px-4 py-4 text-sm">
          <div>
            평균 :{" "}
            <span className="font-bold">
              {formatNumberWithUnits(Math.round(average * 100) / 100 || 0) +
                " " +
                unit}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  ) : (
    <></>
  );
}
