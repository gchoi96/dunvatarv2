import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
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

export default function SpecSearchForm() {
  return (
    <Form action="/spec/search" className="flex gap-2">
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
      <Input name="nickname" placeholder="닉네임/모험단" className="flex-1" />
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
