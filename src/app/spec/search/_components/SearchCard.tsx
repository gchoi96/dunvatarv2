import { ICharacterSummary } from "@/types/CharacterSummary";

import Image from "next/image";
import Link from "next/link";
import { JOB_ID_MAP, SERVER_MAP } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { getRarityBGColor, getSetShortName } from "../../utils";

interface Props {
  character: ICharacterSummary;
}

export function SearchCard({ character }: Props) {
  const { id, nickname, server, jobId, jobGrowId, fame, adventure } = character;
  console.log(character.set);
  return (
    <Link href={`/spec/detail/${server}/${id}`} className="block">
      <div className="relative bg-card border rounded-xl px-4 py-6 transform hover:scale-[1.02] transition-transform flex flex-col gap-2">
        <div className="flex items-center space-x-4 ">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary">
            <Image
              src={`${process.env.NEXT_PUBLIC_CHARACTER_IMAGE_URL}/${server}/characters/${id}?zoom=1`}
              alt={nickname}
              width={200}
              height={230}
              className="object-fit scale-200"
            />
          </div>
          <div className="flex flex-col flex-1 min-w-0 ">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg truncate">{nickname}</h3>
              <span className="text-xs text-[#0A7900]">{adventure}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <p>{JOB_ID_MAP[jobId].jobGrow[jobGrowId]}</p>
              <p>{SERVER_MAP[server]?.display}</p>
            </div>
            <div className="flex justify-end items-center text-xs text-muted-foreground mt-1 gap-1">
              <Image
                src="/ico_fame.svg"
                alt="ico_fame"
                width={14}
                height={14}
              />
              <p>{fame}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1 w-full mt-2">
          <div className="flex justify-around items-center">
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
        </div>
        <div className="absolute top-2 right-4 text-xs flex gap-1">
          {character.set?.name && (
            <span
              className={cn(
                "px-1 py-px rounded-xs text-card font-bold",
                getRarityBGColor(character.set.grade.replace(/\d/, ""))
              )}
            >
              {getSetShortName(character.set.name)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
