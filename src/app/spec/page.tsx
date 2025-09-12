"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../_components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../_components/ui/select";
import { JOB_GROW_MAP, QUERY_KEYS, SERVER_MAP } from "@/lib/constants";
import { Input } from "../_components/ui/input";
import { Button } from "../_components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getRankingMain } from "@/lib/api";

import { cn } from "@/lib/utils";
import { JOB_GROW_ID } from "@/lib/enum";
const colorVariants = {
  rankingTextBG: [null, "bg-yellow-500", "bg-gray-400", "bg-amber-600"],
  avatarBorder: [
    null,
    "border-yellow-500/50",
    "border-gray-400/50",
    "border-amber-600/50",
  ],
};

export default function SpecPage() {
  const [server, setServer] = useState("adventure");
  const [nickname, setNickname] = useState("");
  const router = useRouter();

  const { data } = useQuery({
    queryKey: [QUERY_KEYS.RANKING_MAIN],
    queryFn: async () => {
      const response = await getRankingMain();
      return response;
    },
  });

  useEffect(() => {
    console.log(data);
  }, [data]);
  const handleSearch = () => {
    if (nickname.trim()) {
      router.push(
        `/spec/search?server=${server}&nickname=${encodeURIComponent(nickname)}`
      );
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="space-y-8 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">캐릭터 스펙</h1>
        <p className="text-muted-foreground text-lg">
          캐릭터의 스펙 점수를 확인해보세요
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">캐릭터 검색</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Select value={server} onValueChange={setServer}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="서버" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={"adventure"}>모헙단</SelectItem>
                  {Object.values(SERVER_MAP).map(({ display, id }) => (
                    <SelectItem key={id} value={id}>
                      {display}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                placeholder="캐릭터 닉네임을 입력하세요"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button onClick={handleSearch} disabled={!nickname.trim()}>
                <Search className="mr-2 h-4 w-4" />
                검색
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">캐릭터 랭킹</h2>
          <p className="text-muted-foreground">스펙 점수 기준 TOP 3</p>
        </div>
        <div className="hidden md:flex items-end justify-center gap-4 mb-8">
          {data &&
            (() => {
              const sortedData = [data[1], data[0], data[1]];
              return sortedData.map((rankedInfo, idx) => {
                const ranking = [2, 1, 3][idx];
                const isFirst = ranking === 1;
                return (
                  <div
                    className="flex flex-col bg-card items-center"
                    key={rankedInfo.id}
                  >
                    <div
                      className={cn(
                        `relative bg-gradient-to-br border rounded-xl p-4 transform hover:scale-105 transition-transform`,
                        isFirst ? "w-72" : "w-64"
                      )}
                    >
                      <Link
                        href={`/spec/detail/${rankedInfo.id}`}
                        className="block"
                      >
                        <div
                          className={cn(
                            "flex flex-col items-center",
                            isFirst ? "space-y-6" : "space-y-3"
                          )}
                        >
                          <div className="relative">
                            <div
                              className={cn(
                                "w-20 h-20 rounded-full overflow-hidden border-4",
                                colorVariants.avatarBorder[ranking]
                              )}
                            >
                              <Image
                                src={`${process.env.NEXT_PUBLIC_CHARACTER_IMAGE_URL}/${rankedInfo.server}/characters/${rankedInfo.id}?zoom=1`}
                                alt={rankedInfo.nickname}
                                width={200}
                                height={230}
                                className="object-fit scale-200"
                              />
                            </div>
                            <div
                              className={cn(
                                "absolute -top-2 -right-2 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold",
                                colorVariants.rankingTextBG[ranking]
                              )}
                            >
                              {[2, 1, 3][idx]}
                            </div>
                          </div>
                          <div className="text-center">
                            <h3 className="font-bold text-lg">
                              {rankedInfo.nickname}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <p>{SERVER_MAP[rankedInfo.server].display}</p>
                              <p>
                                {
                                  JOB_GROW_MAP[
                                    rankedInfo.jobGrowId as JOB_GROW_ID
                                  ].display
                                }
                              </p>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                              {rankedInfo.power}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                );
              });
            })()}
        </div>
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full bg-transparent"
            asChild
          >
            <Link href="/spec/ranking">
              <TrendingUp className="mr-2 h-5 w-5" />
              전체 랭킹 보기
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
