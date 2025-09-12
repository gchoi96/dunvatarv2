"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { SERVER_MAP } from "@/lib/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { Input } from "@/app/_components/ui/input";
import { Button } from "@/app/_components/ui/button";
import { apiFetch } from "@/lib/api";

const servers = Object.values(SERVER_MAP);

// 더미 캐릭터 데이터 생성 함수
const generateCharacters = (
  startIndex: number,
  count: number,
  searchNickname: string
) => {
  return Array.from({ length: count }, (_, i) => {
    const id = `char-${startIndex + i}`;
    const classes = [
      "남거너사",
      "여거너사",
      "남격투가",
      "여격투가",
      "남거너",
      "여거너",
      "남법사",
      "여법사",
    ];
    const randomClass = classes[Math.floor(Math.random() * classes.length)];

    return {
      id,
      nickname: searchNickname
        ? `${searchNickname}${i > 0 ? i : ""}`
        : `캐릭터${startIndex + i}`,
      characterClass: randomClass,
      level: Math.floor(Math.random() * 10) + 100,
      adventureName: `모험단${Math.floor(Math.random() * 1000)}`,
      fame: Math.floor(Math.random() * 50000) + 10000,
      finalDamage: Math.floor(Math.random() * 200) + 100,
      criticalRate: Math.floor(Math.random() * 50) + 50,
      imageUrl: "/placeholder.svg",
      server: servers[Math.floor(Math.random() * servers.length)].id,
    };
  });
};

export default function SpecSearchPage() {
  useEffect(() => {
    (async () => {
      await apiFetch("/api/login");
    })();
  }, []);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [characters, setCharacters] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [server, setServer] = useState("anton");
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    const serverParam = searchParams.get("server");
    const nicknameParam = searchParams.get("nickname");

    if (serverParam) setServer(serverParam);
    if (nicknameParam) setNickname(nicknameParam);

    setCharacters(generateCharacters(0, 12, nicknameParam || ""));
  }, [searchParams]);

  const handleSearch = () => {
    if (nickname.trim()) {
      router.push(
        `/spec/search?server=${server}&nickname=${encodeURIComponent(nickname)}`
      );
      // 새로운 검색 결과로 데이터 리셋
      setCharacters(generateCharacters(0, 12, nickname));
      setHasMore(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="space-y-4 py-4">
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-bold">캐릭터 검색 결과</h1>
          <div className="flex items-center gap-2">
            <Select value={server} onValueChange={setServer}>
              <SelectTrigger className="w-[100px] rounded-full">
                <SelectValue placeholder="서버" />
              </SelectTrigger>
              <SelectContent>
                {servers.map((server) => (
                  <SelectItem key={server.id} value={server.id}>
                    {server.display}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="캐릭터 닉네임"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-[200px] rounded-full"
            />
            <Button size="icon" className="rounded-full" onClick={handleSearch}>
              <Search className="h-4 w-4" />
              <span className="sr-only">검색</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {characters.map((character) => (
          <div key={character.id} className="space-y-6">
            <div className="overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow">
              <Link href={`/spec/detail/${character.id}`} className="block">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={character.imageUrl || "/placeholder.svg"}
                    alt={character.nickname}
                    fill
                    className="object-cover transition-transform hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                    Lv.{character.level}
                  </div>
                  <div className="absolute top-2 right-2 bg-primary/90 text-white px-2 py-1 rounded text-xs">
                    {character.server}
                  </div>
                </div>
              </Link>
              <div className="p-4">
                <div className="space-y-2">
                  <h2 className="font-semibold line-clamp-1">
                    {character.nickname}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {character.characterClass}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {character.adventureName}
                  </p>
                </div>
                <div className="mt-3 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">명성:</span>
                    <span className="font-medium">
                      {character.fame.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">최종뎀증:</span>
                    <span className="font-medium text-primary">
                      {character.finalDamage}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">크리티컬:</span>
                    <span className="font-medium">
                      {character.criticalRate}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
