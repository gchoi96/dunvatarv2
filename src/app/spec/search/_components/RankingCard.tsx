import {
  BufferSummary,
  CharacterSummary,
  DamageDealerSummary,
} from "@/types/CharacterSummary";

import Image from "next/image";
import Link from "next/link";
import { JOB_GROW_MAP, SERVER_MAP } from "@/lib/constants";
import { JOB_GROW } from "@/lib/enum";
import { Target, TrendingUp } from "lucide-react";

interface Props {
  character: CharacterSummary;
}

const iconStyle = "w-3 h-3";

export function RankingCard({ character }: Props) {
  const { id, nickname, server, jobGrowId, fame, adventure } = character;
  let [critical, power] = [0, 0];

  if (character.isBuffer) {
    power = (character as BufferSummary).buffScore || 5000000;
    critical = (character as BufferSummary).buffRate || 2302.6;
  } else {
    power = (character as DamageDealerSummary).power;
    critical = (character as DamageDealerSummary).critical;
  }
  return (
    <Link href={`/spec/detail/${id}`} className="block">
      <div className="relative bg-card border rounded-xl p-4 transform hover:scale-[1.02] transition-transform flex flex-col gap-2">
        <div className="flex items-center space-x-4 ">
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary">
              <Image
                src={`${process.env.NEXT_PUBLIC_CHARACTER_IMAGE_URL}/${server}/characters/${id}?zoom=1`}
                alt={nickname}
                width={200}
                height={230}
                className="object-fit scale-200"
              />
            </div>
          </div>
          <div className="flex flex-col flex-1 min-w-0 ">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg truncate">{nickname}</h3>
              <span className="text-xs text-[#0A7900]">{adventure}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <p>{JOB_GROW_MAP[jobGrowId as JOB_GROW].display}</p>
              <p>{SERVER_MAP[server].display}</p>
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
        <div className="flex flex-col gap1 w-full">
          <div className="flex justify-between items-center">
            <h1 className="text-lg font-bold text-primary">{power}</h1>
            <div className="flex items-center gap-1">
              {character.isBuffer ? (
                <TrendingUp className={iconStyle} />
              ) : (
                <Target className={iconStyle} />
              )}
              <span className="text-xs">{critical}%</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
