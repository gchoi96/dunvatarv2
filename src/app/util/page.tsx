import { Hammer } from "lucide-react";
import UtilCard from "./_components/UtilCard";

export default function EtcToolsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">유틸</h1>
        <p className="text-muted-foreground">
          던전앤파이터 게임 플레이에 도움이 되는 다양한 유틸리티
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <UtilCard
          icon={<Hammer className="h-5 w-5 text-primary" />}
          title={"증폭 시뮬레이터"}
          description="증폭 시뮬레이션을 통해 필요한 재료와 비용을 미리
              계산해보세요."
          content={["증폭 성공 확률 계산", "필요 재료 및 비용 예측"]}
          buttonText="시뮬레이션"
          href="/util/reinforce"
        />
      </div>
    </div>
  );
}
