import { getAvatarUrl } from "@/app/spec/utils";
import { JOB_GROW_MAP, SERVER_MAP } from "@/lib/constants";
import {
  BufferDetail,
  DamageDealerDetail,
  SpecDetailResponse,
} from "@/types/model/SpecDetail";
import Image from "next/image";
import Link from "next/link";

interface Props {
  data: SpecDetailResponse;
}
function SubStats({ data }: Props) {
  if (data.isBuffer) {
    const character = data as BufferDetail;
    return (
      <div className="flex flex-col justify-center items-start gap-2">
        <div className="flex flex-col items-start gap-px">
          <span className="text-xs text-muted-foreground font-bold">
            버프 점수
          </span>
          <h1 className="text-xl font-bold text-primary">
            {character.score.toLocaleString()}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-start gap-px">
            <span className="text-xs text-muted-foreground font-bold">
              {character.mainStat.type}
            </span>
            <h1 className="text-md font-bold">
              {character.mainStat.value.toLocaleString()}
            </h1>
          </div>
          <div className="flex flex-col items-start gap-px">
            <span className="text-xs text-muted-foreground font-bold">
              증폭률
            </span>
            <h1 className="text-md font-bold">{(10660).toLocaleString()}%</h1>
          </div>
        </div>
      </div>
    );
  }
  const character = data as DamageDealerDetail;
  return (
    <div className="flex flex-col justify-center items-start gap-2">
      <div className="flex flex-col items-start gap-px">
        <span className="text-xs text-muted-foreground font-bold">
          데미지 점수
        </span>
        <h1 className="text-xl font-bold text-primary">
          {data.score.toLocaleString()}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex flex-col items-start gap-px">
          <span className="text-xs text-muted-foreground font-bold">
            크리티컬
          </span>
          <h1 className="text-md font-bold">{character.critical}%</h1>
        </div>
        <div className="flex flex-col items-start gap-px">
          <span className="text-xs text-muted-foreground font-bold">
            버프강화
          </span>
          <h1 className="text-md font-bold">{106}%</h1>
        </div>
        <div className="flex flex-col items-start gap-px">
          <span className="text-xs text-muted-foreground font-bold">
            쿨타임 감소
          </span>
          <h1 className="text-md font-bold">
            {character.finalCooldownReduction}%
          </h1>
        </div>
      </div>
    </div>
  );
}

export default function SpecDetailSummary({ data }: Props) {
  return (
    <div className="twitter-card gap-2">
      <div className="flex justify-between">
        <div className="flex flex-col md:flex-row items-center gap-2">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-secondary border-3 border-primary/30">
            <Image
              src={getAvatarUrl(data.server, data.id)}
              alt={data.nickname}
              width={200}
              height={230}
              className="object-fit scale-200"
            />
          </div>
          <div className="flex flex-col justify-between items-center md:h-full">
            <div className="flex flex-col items-center">
              <Link
                href={`/spec/search?server=adventure&nickname=${data.adventure.name}`}
              >
                <span className="flex gap-1 text-xs text-[#0A7900]">
                  {data.adventure.name}
                </span>
              </Link>
              <div className="flex gap-1 items-center font-bold">
                <h1 className="text-muted-foreground">
                  {SERVER_MAP[data.server].display}
                </h1>
                <h1>{data.nickname}</h1>
              </div>
            </div>
            <div className="flex flex-col items-center text-xs text-muted-foreground">
              <div className="flex gap-1 items-center ">
                <span>Lv.{data.level}</span>
                <span>{JOB_GROW_MAP[data.jobGrowId].display}</span>
              </div>
              <div className="flex gap-1">
                <Image
                  src="/ico_fame.svg"
                  alt="ico_fame"
                  width={14}
                  height={14}
                />
                <span className="text-xs">{data.fame.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
        <SubStats data={data} />
      </div>
    </div>
  );
}
