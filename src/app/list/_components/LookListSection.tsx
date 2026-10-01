"use client";

import InfiniteScroll from "react-infinite-scroll-component";

import LoadingSpinner from "@/app/_components/LoadingSpinner";
import LookCard from "@/app/_components/LookCard";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useLookListQuery } from "../hooks/useLookListQuery";
import { useListStore } from "@/stores/listStore";

export default function LookListSection() {
  const { selectedJob, selectedOrder, selectedAvatarParts, setSelectedJob } =
    useListStore((state) => ({
      selectedJob: state.selectedJob,
      selectedOrder: state.selectedOrder,
      selectedAvatarParts: state.selectedAvatarParts,
      setSelectedJob: state.setSelectedJob,
    }));

  const job = useSearchParams().get("job");

  const { data, fetchNextPage, hasNextPage } = useLookListQuery({
    job: selectedJob,
    order: selectedOrder,
    avatarPartIds: Object.values(selectedAvatarParts),
  });

  useEffect(() => {
    if (!job) return;
    setSelectedJob(job);
  }, [job, setSelectedJob]);

  return (
    <InfiniteScroll
      dataLength={
        data?.pages.reduce((acc, page) => acc + page.items.length, 0) ?? 0
      }
      next={fetchNextPage}
      hasMore={hasNextPage}
      loader={<LoadingSpinner />}
      endMessage={
        <div className="py-8 text-center text-muted-foreground">
          더 이상 표시할 항목이 없습니다
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data?.pages.map((page) =>
          page.items.map((item, idx) => (
            <LookCard key={`${item.id}-${idx}`} data={item} />
          ))
        )}
      </div>
    </InfiniteScroll>
  );
}
