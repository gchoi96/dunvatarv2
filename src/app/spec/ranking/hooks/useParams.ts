import { useEffect, useState } from "react";

import { useSearchParams, useRouter } from "next/navigation";

export default function useRankingParams() {
  const router = useRouter();

  const [rankingParams, setRankingParams] = useState({
    job: "dealer",
    jobGrow: "",
    page: 1,
  });

  const searchParams = useSearchParams();

  useEffect(() => {
    const params = { job: "dealer", jobGrow: "", page: 1 };
    params.job = searchParams.get("job") || "dealer";

    if (params.job !== "dealer" && params.job !== "buffer") {
      const jobGrow = searchParams.get("jobGrow");
      params.jobGrow = jobGrow ? jobGrow : "";
      if (!params.jobGrow) {
        params.job = "dealer";
      }
    }
    params.page = Number(searchParams.get("page")) || 1;
    setRankingParams(params);
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("job", rankingParams.job);
    params.set("jobGrow", rankingParams.jobGrow || "");
    params.set("page", "" + rankingParams.page || "1");
    router.replace(`?${params.toString()}`);
  }, [router, rankingParams]);

  return { rankingParams, setRankingParams };
}
