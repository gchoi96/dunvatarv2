import { formatNumberWithUnits } from "@/lib/utils";
import { HTMLAttributes } from "react";
import { cx } from "class-variance-authority";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
} from "@/app/_components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
type ChartData = {
  min: number;
  max: number;
  count: number;
}[];

interface Props extends HTMLAttributes<HTMLDivElement> {
  chartConfig: ChartConfig;
  data: ChartData;
}

export default function ReinforceChart({
  data,
  chartConfig,
  className,
  ...props
}: Props) {
  return (
    <ChartContainer
      config={chartConfig}
      className={cx("min-h-[200px]", className)}
      {...props}
    >
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="min"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={formatNumberWithUnits}
        />
        <YAxis
          dataKey="count"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={formatNumberWithUnits}
        />
        <ChartLegend content={<ChartLegendContent />} />
        <ChartTooltip
          content={(el) => {
            if (!el.payload || !el.payload[0]) {
              return;
            }
            return (
              <div className="grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl">
                {el?.payload[0].payload.min === el?.payload[0].payload.max ? (
                  <span className="text-[10px]">{`${formatNumberWithUnits(el?.payload[0].payload.min)}`}</span>
                ) : (
                  <span className="text-[10px]">{`${formatNumberWithUnits(el?.payload[0].payload.min)} ~ ${formatNumberWithUnits(el?.payload[0].payload.max)}`}</span>
                )}
                {el.payload[0].payload.percent > -1 && (
                  <span className="text-[10px]">
                    {`~ 상위 ${Math.round(el.payload[0].payload.percent * 1000) / 1000}%`}
                  </span>
                )}
                <span className="font-bold">
                  {el?.payload[0].payload.values.length}회
                </span>
              </div>
            );
          }}
        />
        <Bar dataKey="count" className="fill-primary" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
