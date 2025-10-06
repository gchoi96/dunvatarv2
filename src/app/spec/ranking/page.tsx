"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { ChevronLeft, TrendingUp } from "lucide-react";
import { JOB_GROW } from "@/lib/enum";
import { JOB_ID_MAP, QUERY_KEYS } from "@/lib/constants";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRankingData } from "@/lib/api";
import { RankCardMobile } from "../_components/RankingCard";
import Pagination from "./_components/Pagination";
import JobGroupSelect from "./_components/JobGroupSelect";
import useRankingParams from "./hooks/useParams";
export type JobGroup = "dealer" | "buffer" | string;

export default function SpecRankingPage() {
  const { rankingParams, setRankingParams } = useRankingParams();
  const availableJobs = useMemo(() => {
    if (["all", "dealer", "buffer"].includes(rankingParams.job)) {
      return [];
    }
    return Object.keys(JOB_ID_MAP[rankingParams.job].jobGrow);
  }, [rankingParams.job]);

  const { data, isFetching } = useQuery({
    queryKey: [
      QUERY_KEYS.RANKING_LIST,
      rankingParams.job,
      rankingParams.jobGrow,
      rankingParams.page,
    ],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const response = await getRankingData({
        jobId: rankingParams.job,
        jobGrowId: rankingParams.jobGrow || "",
        page: rankingParams.page,
      });
      return response;
    },
  });

  const handelJobGroupChange = (job: JobGroup) => {
    const jobGrow =
      job === "dealer" || job === "buffer"
        ? ""
        : Object.keys(JOB_ID_MAP[job].jobGrow)[0];

    setRankingParams({ job, jobGrow, page: 1 });
  };

  const handleJobChange = (jobGrow: JOB_GROW) => {
    setRankingParams((prev) => ({ ...prev, jobGrow, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setRankingParams((prev) => ({ ...prev, page }));
  };

  useEffect(() => {
    if (data && !isFetching) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [data, isFetching]);

  return (
    <div className="space-y-6 py-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/spec">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">뒤로 가기</span>
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">랭킹</h1>
        </div>

        <JobGroupSelect
          jobGrow={rankingParams.jobGrow}
          jobGroup={rankingParams.job}
          handelJobGroupChange={handelJobGroupChange}
          handleJobChange={handleJobChange}
          availableJobs={availableJobs}
        />
      </div>

      <Card className="gap-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-primary" />
            <div className="flex gap-2">
              <span>
                {rankingParams.job === "dealer"
                  ? "딜러"
                  : rankingParams.job === "buffer"
                    ? "버퍼"
                    : JOB_ID_MAP[rankingParams.job].jobGrow[
                        availableJobs.find(
                          (job) => job === rankingParams.jobGrow
                        ) || ""
                      ]}
              </span>
              <span>랭킹</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            장비 점수를 기준으로 정렬된 랭킹입니다.
          </p>
        </CardContent>
      </Card>
      <div className="space-y-3">
        {data && data.items.length ? (
          data.items.map((el, idx) => (
            <RankCardMobile character={el} key={el.id + idx} />
          ))
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            표시할 항목이 없습니다
          </div>
        )}
      </div>
      <Pagination
        currentPage={rankingParams.page}
        totalPages={data?.pagination.totalPages || 1}
        handlePageChange={handlePageChange}
      />
      <div className="text-center text-sm text-muted-foreground">
        {(rankingParams.page - 1) * 20 + 1}-{Math.min(rankingParams.page * 20)}
        위 표시
      </div>
    </div>
  );
}
