"use client";

import { Button } from "@/app/_components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { SERVER_MAP } from "@/lib/constants";
import { Search } from "lucide-react";
import Form from "next/form";
import AutoComplete from "./AutoComplete";
import { FormEvent, useState } from "react";

export default function SpecSearchForm() {
  const [history, setHistory] = useState(() => {
    if (typeof window === "undefined") {
      return new Set<string[]>();
    }
    return new Set(
      JSON.parse(localStorage.getItem("searchHistory") || "[]") as string[][]
    );
  });
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.target as HTMLFormElement);
    const values = [...formData.values()] as string[];
    setHistory(
      (prev) =>
        new Set([
          ...[...prev].filter(
            (el) => values[0] !== el[0] || values[1] !== el[1]
          ),
          [values[0], values[1]],
        ])
    );
  };

  return (
    <Form action="/spec/search" className="flex gap-2" onSubmit={handleSubmit}>
      <Select defaultValue={"all"} name="server">
        <SelectTrigger className="w-[100px]">
          <SelectValue placeholder="서버" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={"all"}>전체</SelectItem>
          <SelectItem value={"adventure"}>모험단</SelectItem>
          {Object.values(SERVER_MAP).map(({ display, id }) => (
            <SelectItem key={id} value={id}>
              {display}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <AutoComplete history={history} setHistory={setHistory} />
      <Button className="hidden sm:flex">
        <Search className="mr-2 h-4 w-4" />
        검색
      </Button>
      <Button size="icon" className="rounded-full sm:hidden">
        <Search className="h-4 w-4" />
        <span className="sr-only">검색</span>
      </Button>
    </Form>
  );
}
