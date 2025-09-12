import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Share2, Bookmark } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { Card, CardContent } from "@/app/_components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/_components/ui/tabs";

// 더미 캐릭터 상세 데이터
const characterDetail = {
  id: "char-1",
  nickname: "최강전사",
  characterClass: "남거너사",
  level: 110,
  adventureName: "최강모험단",
  server: "안톤",
  fame: 45230,
  finalDamage: 185,
  criticalRate: 95,
  buffLevel: 12,
  imageUrl: "/placeholder.svg",
  equipment: [
    {
      slot: "무기",
      name: "천계의 검",
      grade: "에픽",
      reinforcement: "+12",
      imageUrl: "/placeholder.svg",
    },
    {
      slot: "상의",
      name: "용기사의 갑옷",
      grade: "에픽",
      reinforcement: "+10",
      imageUrl: "/placeholder.svg",
    },
    {
      slot: "하의",
      name: "용기사의 레그아머",
      grade: "에픽",
      reinforcement: "+10",
      imageUrl: "/placeholder.svg",
    },
    {
      slot: "어깨",
      name: "용기사의 견갑",
      grade: "에픽",
      reinforcement: "+10",
      imageUrl: "/placeholder.svg",
    },
    {
      slot: "벨트",
      name: "용기사의 벨트",
      grade: "에픽",
      reinforcement: "+10",
      imageUrl: "/placeholder.svg",
    },
    {
      slot: "신발",
      name: "용기사의 부츠",
      grade: "에픽",
      reinforcement: "+10",
      imageUrl: "/placeholder.svg",
    },
  ],
  stats: {
    strength: 2850,
    intelligence: 450,
    vitality: 1200,
    spirit: 800,
    physicalAttack: 15420,
    magicalAttack: 8950,
    physicalDefense: 12500,
    magicalDefense: 9800,
    hp: 45000,
    mp: 25000,
  },
};

export default function SpecDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/spec/search">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">뒤로 가기</span>
            </Link>
          </Button>
          <h1 className="text-xl font-bold md:text-2xl">캐릭터 스펙</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Share2 className="h-5 w-5" />
            <span className="sr-only">공유하기</span>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bookmark className="h-5 w-5" />
            <span className="sr-only">북마크</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
        {/* 왼쪽: 캐릭터 기본 정보 */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="aspect-[3/4] relative overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={characterDetail.imageUrl || "/placeholder.svg"}
                    alt={characterDetail.nickname}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                    Lv.{characterDetail.level}
                  </div>
                  <div className="absolute top-2 right-2 bg-primary/90 text-white px-2 py-1 rounded text-xs">
                    {characterDetail.server}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h2 className="text-xl font-bold">
                      {characterDetail.nickname}
                    </h2>
                    <p className="text-muted-foreground">
                      {characterDetail.characterClass}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {characterDetail.adventureName}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        명성:
                      </span>
                      <span className="font-medium">
                        {characterDetail.fame.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        최종 데미지 증가율:
                      </span>
                      <span className="font-bold text-primary text-lg">
                        {characterDetail.finalDamage}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        크리티컬 확률:
                      </span>
                      <span className="font-medium">
                        {characterDetail.criticalRate}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        버프강화 레벨:
                      </span>
                      <span className="font-medium">
                        +{characterDetail.buffLevel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 twitter-card">
          <Tabs defaultValue="equipment" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="equipment">장비</TabsTrigger>
              <TabsTrigger value="stats">능력치</TabsTrigger>
            </TabsList>

            <TabsContent value="equipment" className="space-y-4">
              <Tabs defaultValue="gear" className="w-full">
                <TabsList className="w-full">
                  <TabsTrigger value="gear">장비</TabsTrigger>
                  <TabsTrigger value="buff">버프강화</TabsTrigger>
                  <TabsTrigger value="avatar">아바타</TabsTrigger>
                  <TabsTrigger value="sera">세라아이템</TabsTrigger>
                  <TabsTrigger value="emblem">휘장&버프</TabsTrigger>
                </TabsList>

                <TabsContent value="gear" className="space-y-3 pt-4">
                  {characterDetail.equipment.map((item) => (
                    <div
                      key={item.slot}
                      className="flex items-center gap-3 rounded-xl border p-3"
                    >
                      <div className="relative h-12 w-12 overflow-hidden rounded-md bg-muted">
                        <Image
                          src={item.imageUrl || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                        {item.reinforcement && (
                          <div className="absolute bottom-0 right-0 bg-primary text-white text-xs px-1 rounded-tl">
                            {item.reinforcement}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{item.slot}</span>
                          <span>•</span>
                          <span className="text-primary">{item.grade}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="buff" className="pt-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center text-muted-foreground">
                        버프강화 정보가 여기에 표시됩니다
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="avatar" className="pt-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center text-muted-foreground">
                        아바타 정보가 여기에 표시됩니다
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="sera" className="pt-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center text-muted-foreground">
                        세라아이템 정보가 여기에 표시됩니다
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="emblem" className="pt-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center text-muted-foreground">
                        휘장&버프 정보가 여기에 표시됩니다
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="stats" className="pt-4">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg">기본 능력치</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">힘:</span>
                          <span className="font-medium">
                            {characterDetail.stats.strength.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">지능:</span>
                          <span className="font-medium">
                            {characterDetail.stats.intelligence.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">체력:</span>
                          <span className="font-medium">
                            {characterDetail.stats.vitality.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">정신력:</span>
                          <span className="font-medium">
                            {characterDetail.stats.spirit.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg">전투 능력치</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            물리 공격력:
                          </span>
                          <span className="font-medium">
                            {characterDetail.stats.physicalAttack.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            마법 공격력:
                          </span>
                          <span className="font-medium">
                            {characterDetail.stats.magicalAttack.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            물리 방어력:
                          </span>
                          <span className="font-medium">
                            {characterDetail.stats.physicalDefense.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            마법 방어력:
                          </span>
                          <span className="font-medium">
                            {characterDetail.stats.magicalDefense.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">HP:</span>
                          <span className="font-medium">
                            {characterDetail.stats.hp.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">MP:</span>
                          <span className="font-medium">
                            {characterDetail.stats.mp.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
