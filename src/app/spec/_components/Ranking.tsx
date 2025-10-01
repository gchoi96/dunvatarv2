import { RankingMainResponse } from "@/types/model/RankingMain";
import { RankCardDesktop, RankCardMobile } from "./RankingCard";

interface Props {
  data: RankingMainResponse;
}

export default function Ranking({ data }: Props) {
  if (!data) {
    return null;
  }

  const sortedData = [data[1], data[0], data[2]];
  return (
    <>
      <div className="hidden md:flex items-end justify-center gap-4">
        {sortedData.map((el) => (
          <RankCardDesktop key={el.id} character={el} />
        ))}
      </div>
      <div className="flex md:hidden flex-col gap-2 w-full">
        {data.map((el) => {
          return <RankCardMobile character={el} key={el.id} />;
        })}
      </div>
    </>
  );
}
