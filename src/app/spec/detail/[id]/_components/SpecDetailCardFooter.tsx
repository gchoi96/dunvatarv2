import {
  BufferDetail,
  DamageDealerDetail,
  SpecDetailResponse,
} from "@/types/model/SpecDetail";

export default function SpecDetailCardFooter({
  character,
}: {
  character: SpecDetailResponse;
}) {
  return (
    <div className="text-sm">
      {character.isBuffer
        ? (() => {
            const buffer = character as BufferDetail;
            return (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">데미지 증가량</span>
                  <span className="font-medium">
                    {buffer.finalDamageIncrease}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">버프 스킬 레벨</span>
                  <span className="font-medium">{buffer.buff.level}Lv</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {buffer.mainStat.type}
                  </span>
                  <span className="font-medium">
                    {buffer.mainStat.value.toLocaleString()}
                  </span>
                </div>
              </>
            );
          })()
        : (() => {
            const dealer = character as DamageDealerDetail;
            return (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">크리티컬 확률</span>
                  <span className="font-medium">{dealer.critical}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">버프강화</span>
                  <span className="font-medium">+{character.buff.level}Lv</span>
                </div>
              </>
            );
          })()}
    </div>
  );
}
