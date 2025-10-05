import type React from "react";
import { TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import Link from "next/link";
import SpecSearchForm from "./_components/SpecSearchForm";
import Ranking from "./_components/Ranking";

import { getRankingMain } from "@/lib/api";

export default async function SpecPage() {
  const rankingData = await getRankingMain();
  return (
    <div className="space-y-8 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">캐릭터 검색</h1>
        <p className="text-muted-foreground text-lg">
          캐릭터의 장비 점수를 확인해보세요
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">캐릭터 검색</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SpecSearchForm />
            <div className="text-center">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full bg-card"
                asChild
              >
                <Link href="/spec/ranking">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  전체 랭킹 보기
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">딜러 랭킹</h2>
          <p className="text-muted-foreground">딜러 데미지 점수 기준 TOP 3</p>
        </div>
        <Ranking data={rankingData} />
      </div>
    </div>
  );
}
