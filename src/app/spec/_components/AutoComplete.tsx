"use client";

import { Input } from "@/app/_components/ui/input";
import { ScrollArea, ScrollBar } from "@/app/_components/ui/scroll-area";
import { SERVER_MAP } from "@/lib/constants";
import { SERVER } from "@/lib/enum";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Dispatch,
  MouseEventHandler,
  SetStateAction,
  useEffect,
  useState,
} from "react";

interface Props {
  history: Set<string[]>;
  setHistory: Dispatch<SetStateAction<Set<string[]>>>;
}
export default function AutoComplete({ history, setHistory }: Props) {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    localStorage.setItem("searchHistory", JSON.stringify([...history]));
  }, [history]);

  const handleClickHistory = (server: string, nickname: string) => {
    setVisible(false);
    setHistory(
      (prev) =>
        new Set([
          ...[...prev].filter((el) => server !== el[0] || nickname !== el[1]),
          [server, nickname],
        ])
    );

    router.push(`/spec/search?server=${server}&nickname=${nickname}`);
  };

  const handleDelete =
    (server: string, nickname: string): MouseEventHandler<HTMLOrSVGElement> =>
    (e) => {
      e.stopPropagation();
      e.preventDefault();
      setHistory((prev) => {
        return new Set(
          [...prev].filter((el) => !(server === el[0] && nickname === el[1]))
        );
      });
    };

  const handleAllDelete = () => {
    setHistory(new Set<string[]>());
  };

  return (
    <div
      className="flex relative w-full"
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      <Input
        name="nickname"
        placeholder="닉네임/모험단"
        className="flex-1"
        maxLength={14}
      />
      {visible && history.size > 0 && (
        <div
          className={cn(
            "border-input flex min-w-0 rounded-md border bg-card w-[120%] sm:w-full",
            "px-1 py-1 shadow-xs transition-[color,box-shadow] outline-none",
            "absolute top-11 z-1000 flex-col left-[-10%] sm:left-0"
          )}
        >
          <div className="flex justify-between text-xs px-6 py-2">
            <p className="font-bold">검색 기록</p>
            <p
              className="text-secondary-foreground cursor-pointer"
              onMouseDown={handleAllDelete}
            >
              전체 삭제
            </p>
          </div>
          <ScrollArea
            className={cn("overflow-y-hidden px-2", history.size > 7 && "h-60")}
          >
            {[...history].reverse().map(([server, nickname]) => (
              <div
                className="py-2 flex items-center px-2 cursor-pointer border-t first:border-none text-xs "
                key={`${server}_${nickname}`}
              >
                <div
                  className="flex gap-2 flex-1"
                  onMouseDown={() => {
                    handleClickHistory(server, nickname);
                  }}
                >
                  <p className="w-12 text-center">
                    {server === "all"
                      ? "전체"
                      : server === "adventure"
                        ? "모험단"
                        : SERVER_MAP[server as SERVER].display}
                  </p>
                  <p>{nickname}</p>
                </div>
                <X
                  className="w-3 h-3 cursor-pointer opacity-80 hover:opacity-100"
                  onMouseDown={handleDelete(server, nickname)}
                />
              </div>
            ))}
            <ScrollBar className="w-1" />
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
