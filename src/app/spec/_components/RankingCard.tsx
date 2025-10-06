import { ICharacterSummary } from "@/types/CharacterSummary";
import { Award, Crown, Medal } from "lucide-react";
import Image from "next/image";
import {
  getAvatarBorderColor,
  getRankBadgeColor,
  getRankColor,
} from "../utils";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { JOB_ID_MAP, SERVER_MAP } from "@/lib/constants";

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-5 w-5 text-yellow-500" />;
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />;
    case 3:
      return <Award className="h-5 w-5 text-amber-600" />;
    default:
      return null;
  }
};

interface Props {
  character: ICharacterSummary;
}

export function RankCardMobile({
  character: {
    id,
    nickname,
    server,
    score1,
    score2,
    isBuffer,
    ranking,
    fame,
    jobGrowName,
  },
}: Props) {
  return (
    <div
      className={cn(
        `relative bg-gradient-to-r border rounded-xl p-4 transform hover:scale-[1.02] transition-transform `,
        getRankColor(ranking)
      )}
    >
      <Link href={`/spec/detail/${server}/${id}`} className="block">
        <div className={`flex items-center space-x-4 `}>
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
            {ranking < 10 && (
              <div
                className={cn(
                  `absolute -top-1 -right-1 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold`,
                  getRankBadgeColor(ranking)
                )}
              >
                {ranking}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg truncate">{nickname}</h3>
                <p className="text-sm text-muted-foreground">{jobGrowName}</p>
                <p className="text-xs text-muted-foreground">
                  {SERVER_MAP[server].display}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-xl font-bold text-primary">
                  {`${score1.toLocaleString()}${isBuffer ? "%" : ""}`}
                </div>
                <div className="text-xs font-medium text-muted-foreground">
                  ({`${score2.toLocaleString()}${isBuffer ? "%" : ""}`})
                </div>
              </div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>명성 : {(fame || 0).toLocaleString()}</span>
              <div className="flex items-center space-x-1">
                {getRankIcon(ranking)}
                <span className="font-medium">#{ranking}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export const RankCardDesktop = ({
  character: {
    id,
    nickname,
    server,
    score1,
    ranking,
    jobId,
    jobGrowId,
    isBuffer,
  },
}: Props) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative bg-card border rounded-xl p-4 transform hover:scale-105 transition-transform w-64`}
      >
        <Link href={`/spec/detail/${server}/${id}`} className="block">
          <div
            className={cn(
              "flex flex-col items-center space-y-3",
              ranking === 1 && "md:space-y-6"
            )}
          >
            <div className="relative">
              <div
                className={cn(
                  "w-20 h-20 rounded-full overflow-hidden border-4",
                  getAvatarBorderColor(ranking)
                )}
              >
                <Image
                  src={`${process.env.NEXT_PUBLIC_CHARACTER_IMAGE_URL}/${server}/characters/${id}?zoom=1`}
                  alt={nickname}
                  width={200}
                  height={230}
                  className="object-fit scale-200"
                />
              </div>
              <div
                className={cn(
                  "absolute -top-2 -right-2 bg-gradient-to-r text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold",
                  getRankBadgeColor(ranking)
                )}
              >
                {ranking}
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-lg">{nickname}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <p>{SERVER_MAP[server].display}</p>
                <p>{JOB_ID_MAP[jobId].jobGrow[jobGrowId]}</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {isBuffer ? score1.toLocaleString() : score1.toLocaleString()}
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};
