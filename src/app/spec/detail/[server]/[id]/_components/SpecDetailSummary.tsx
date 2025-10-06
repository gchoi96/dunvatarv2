import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/app/_components/ui/popover";
import SetBadge from "@/app/spec/_components/SetBadge";

import { getAvatarUrl, getSetShortName } from "@/app/spec/utils";
import { JOB_ID_MAP, SERVER_MAP } from "@/lib/constants";
import { SERVER } from "@/lib/enum";
import { SpecDetailResponse } from "@/types/model/SpecDetail";
import { CircleQuestionMark } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  data: SpecDetailResponse;
}

const getRankingString = (ranking: number, totalCount: number) => {
  return `${ranking.toLocaleString()}위(${Math.floor((ranking / totalCount) * 1000) / 10}%)`;
};

export default function SpecDetailSummary({
  data: { character, ranking },
}: Props) {
  return (
    <div className="twitter-card gap-2 relative">
      <Popover>
        <PopoverTrigger
          className="absolute right-2 top-2 cursor-pointer"
          asChild
        >
          <button className={"flex gap-1 items-center bg-none cursor-pointer"}>
            <CircleQuestionMark className="text-primary h-4 w-4 mt-[1.5px]" />
          </button>
        </PopoverTrigger>
        <PopoverContent className="flex flex-col gap-1 py-2 px-2 w-[380px]">
          <p className="text-xs font-bold">딜러</p>
          <ul className="text-[10px] ">
            <li>
              - <span className="font-medium">장궁/그림자 세트를</span> 기준으로
              데미지 증가 옵션의 총합을 점수로 보여주고 있어요
            </li>
            <li>
              <p>{`- 쿨타임 감소 옵션의 경우 동급 깡딜 장비의 최종뎀으로 적용하고 있어요 (창조 -> 축복 / 나벨 무기 업글 등)`}</p>
            </li>
            <li>
              {`- 비교할 장비가 없는 경우 아처 레거시 무기의 장비 스킬을 기준으로 변환해서 적용하고 있어요 (베누스 고유 / 마법석 / 큐브 등)`}
            </li>
            <li>
              - 황금향 세트의 옵션을 모두 받는 경우 최종 데미지 1%만큼 더해서
              계산 중이에요
            </li>
            <li>
              - 종결 칭호의 모든 스킬 레벨 옵션은 스증 9%로 플래티넘 칭호는 스증
              1.5%로 적용하고 있어요
            </li>
            <li>
              - 특수장비의 나벨 고유 융합석의 경우 아직 -- 융합석으로 적용
              중이에요
            </li>
          </ul>
          <p className="text-xs font-bold">버퍼</p>
          <ul className="text-[10px]">
            <li>
              - 파티원의 데미지를 얼마나 증가시켜 주는지 점수로 보여주고 있어요
            </li>
            <li>
              - 환산 점수의 경우 캐릭터가 뮤즈인 경우를 기준으로 계산된 점수예요
            </li>
            <li>
              <p>
                - 버프 계산에 필요한 상수는 공개된 정보가 없어서 추론 값을
                사용하고 있어요.
              </p>
              <p>실제 적용되는 수치와 차이가 있을 수 있습니다</p>
            </li>
          </ul>
        </PopoverContent>
      </Popover>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex flex-row items-center gap-2 justify-around">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-secondary border-3 border-primary/30">
            <Image
              src={getAvatarUrl(character.server, character.id)}
              alt={character.nickname}
              width={200}
              height={230}
              className="object-fit scale-200"
            />
          </div>
          <div className="flex flex-col justify-between items-center md:h-full">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                <Link
                  href={`/spec/search?server=adventure&nickname=${character.adventure}`}
                >
                  <span className="text-xs text-[#79af7a] font-bold">
                    {character.adventure}
                  </span>
                </Link>
                {character.set?.setName && (
                  <SetBadge
                    grade={character.set.setGrade.replace(/\d/, "")}
                    name={getSetShortName(character.set.setName)}
                  />
                )}
              </div>
              <div className="flex gap-1 items-center font-bold">
                <h1 className="text-sm">
                  {SERVER_MAP[character.server as SERVER].display}
                </h1>
                <h1>{character.nickname}</h1>
              </div>
            </div>
            <div className="flex flex-col items-center text-xs">
              <div className="flex gap-1 items-center ">
                <span>Lv.{character.level}</span>
                <span>
                  {JOB_ID_MAP[character.jobId].jobGrow[character.jobGrowId]}
                </span>
              </div>
              <div className="flex gap-1">
                <Image
                  src="/ico_fame.svg"
                  alt="ico_fame"
                  width={14}
                  height={14}
                />
                <span className="text-xs">
                  {character.fame.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <div className="flex gap-6 items-center ">
            {(character.isBuffer
              ? [
                  ["환산", character.score1],
                  ["4인", character.score2],
                  ["2인", character.score3],
                ].filter((el) => el[1])
              : [
                  ["솔플", character.score1],
                  ["파티", character.score2],
                ]
            ).map(([tag, value]) => (
              <div
                className="flex flex-col gap-[-1px] items-center"
                key={character.id + tag}
              >
                <span className="text-xs px-1.5 py-0.5 bg-primary rounded-xs font-medium text-card">
                  {tag}
                </span>
                <h1 className="text-md font-medium ">
                  {`${value.toLocaleString()}${character.isBuffer ? "%" : ""}`}
                </h1>
              </div>
            ))}
          </div>
          <div className="flex flex-row items-center gap-4">
            <div className="flex flex-col items-center gap-px">
              <span className="text-xs text-muted-foreground font-bold">
                직업 랭킹
              </span>
              <span className="text-xs text-muted-foreground font-bold">
                {getRankingString(
                  ranking.jobRanking,
                  ranking.jobCharacterCount
                )}
              </span>
            </div>
            <div className="flex flex-col items-center gap-px">
              <span className="text-xs text-muted-foreground font-bold">
                {character.isBuffer ? "버퍼" : "딜러"} 랭킹
              </span>
              <span className="text-xs text-muted-foreground font-bold">
                {getRankingString(
                  ranking.totalRanking,
                  ranking.totalCharacterCount
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
