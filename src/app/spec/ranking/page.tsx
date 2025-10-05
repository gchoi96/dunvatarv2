"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { ChevronLeft, TrendingUp } from "lucide-react";
import { JOB, JOB_GROW } from "@/lib/enum";
import { JOB_ID_MAP, QUERY_KEYS } from "@/lib/constants";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRankingData } from "@/lib/api";
import { RankCardMobile } from "../_components/RankingCard";
import Pagination from "./_components/Pagination";
import JobGroupSelect from "./_components/JobGroupSelect";

export type JobGroup = "dealer" | "buffer" | string;

export default function SpecRankingPage() {
  const [jobGroup, setJobGroup] = useState<JobGroup>("dealer");
  const availableJobs = useMemo(() => {
    if (["all", "dealer", "buffer"].includes(jobGroup)) {
      return [];
    }
    return Object.keys(JOB_ID_MAP[jobGroup].jobGrow);
  }, [jobGroup]);

  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isFetching } = useQuery({
    queryKey: [QUERY_KEYS.RANKING_LIST, jobGroup, selectedJob, currentPage],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const response = await getRankingData({
        jobId: jobGroup,
        jobGrowId: selectedJob || "",
        page: currentPage,
      });
      return response;
    },
  });

  const handelJobGroupChange = (jobGroup: JobGroup) => {
    setJobGroup(jobGroup as JOB);

    setSelectedJob(
      jobGroup === "dealer" || jobGroup === "buffer"
        ? null
        : Object.keys(JOB_ID_MAP[jobGroup].jobGrow)[0]
    );
    setCurrentPage(1);
  };

  const handleJobChange = (job: JOB_GROW) => {
    setSelectedJob(job);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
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
          jobGrow={selectedJob}
          jobGroup={jobGroup}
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
                {jobGroup === "dealer"
                  ? "딜러"
                  : jobGroup === "buffer"
                    ? "버퍼"
                    : JOB_ID_MAP[jobGroup].jobGrow[
                        availableJobs.find((job) => job === selectedJob) || ""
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
        currentPage={currentPage}
        totalPages={data?.pagination.totalPages || 1}
        handlePageChange={handlePageChange}
      />
      <div className="text-center text-sm text-muted-foreground">
        {(currentPage - 1) * 20 + 1}-{Math.min(currentPage * 20)}위 표시
      </div>
    </div>
  );
}
