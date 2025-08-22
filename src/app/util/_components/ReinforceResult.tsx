import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import ReinforceChartCard, { ChartDataKey } from "./ReinforceChartCard";

export default function ReinforceResult() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">시뮬레이션 결과</CardTitle>
        <span className="text-xs text-gray-500">
          총 골드는 골드 + 재료 가격을 모두 더한 금액입니다.
        </span>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {(
          [
            { title: "총 골드", chartKey: "totalGold", unit: "골드" },
            { title: "골드", chartKey: "gold", unit: "골드" },
            { title: "조화의 결정체", chartKey: "crystal", unit: "개" },
            { title: "무색 큐브 조각", chartKey: "cube", unit: "개" },
            { title: "장비 파괴 횟수", chartKey: "destroyCount", unit: "회" },
          ] as { title: string; chartKey: ChartDataKey; unit: string }[]
        ).map((props) => (
          <ReinforceChartCard key={props.chartKey} {...props} />
        ))}
      </CardContent>
    </Card>
  );
}
