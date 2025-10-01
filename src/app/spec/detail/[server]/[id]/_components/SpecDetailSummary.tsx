import { getAvatarUrl } from "@/app/spec/utils";
import { JOB_ID_MAP, SERVER_MAP } from "@/lib/constants";
import { SERVER } from "@/lib/enum";
import { SpecDetailResponse } from "@/types/model/SpecDetail";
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
    <div className="twitter-card gap-2">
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
              <Link
                href={`/spec/search?server=adventure&nickname=${character.adventure}`}
              >
                <span className="flex gap-1 text-xs text-[#0A7900]">
                  {character.adventure}
                </span>
              </Link>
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
                  {value.toLocaleString()}
                </h1>
              </div>
            ))}
          </div>
          <div className="flex flex-row items-center gap-4">
            <div className="flex flex-col items-start gap-px">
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
            <div className="flex flex-col items-start gap-px">
              <span className="text-xs text-muted-foreground font-bold">
                전체 랭킹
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
