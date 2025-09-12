"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { Input } from "@/app/_components/ui/input";
import { Button } from "@/app/_components/ui/button";
import { SERVER_MAP } from "@/lib/constants";
import { SERVER } from "@/lib/enum";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { AxiosError } from "axios";
import { useCharacterSearch } from "../detail/[id]/hooks/useCharacterSearch";
import { useFormState, useFormStatus } from "react-dom";
import Form from "next/form";
import {
  FromCharacterError,
  FromCharacterResponseV2,
} from "@/types/model/FromCharacter";
interface CharacterSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CharacterSearchModal({
  open,
  onOpenChange,
}: CharacterSearchModalProps) {
  const router = useRouter();
  const [server, setServer] = useState(SERVER_MAP[SERVER.ANTON].id);
  const [nickname, setNickname] = useState("");
  const { data, mutate, isError, isSuccess, isPending, error } =
    useCharacterSearch(server, nickname);

  const handleSearch = () => {
    mutate();
  };

  useEffect(() => {
    if (!isSuccess) return;
    if (!data) return;
    router.push(`/detail/${data.lookId}`);
    onOpenChange(false);
  }, [isSuccess, data, router, onOpenChange]);

  useEffect(() => {
    if (isError) {
      const errorObject = (error as AxiosError<{ message: string | string[] }>)
        .response?.data;
      const errorMessage = errorObject?.message
        ? Array.isArray(errorObject.message)
          ? errorObject.message[0]
          : errorObject?.message
        : "룩 가져오기 실패";
      toast.error(errorMessage);
    }
  }, [isError, error]);
  // action: (state: Awaited<State>) => State | Promise<State>,
  type FromCharacterFormState = FromCharacterResponseV2 | FromCharacterError;
  const onSubmit = (prevState: FromCharacterFormState, formData: FormData) => {
    const nickname = formData.get("nickname");
    const server = formData.get("server") as SERVER;
    return { message: "" };
  };

  const [state, formAction, isPending2] =
    useFormState<FromCharacterFormState | null>(onSubmit, null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">룩 가져오기</DialogTitle>
        </DialogHeader>
        <Form className="flex flex-col gap-4 py-4" action={onSubmit}>
          <div className="flex flex-row gap-4">
            <Select value={server} onValueChange={setServer} name="server">
              <SelectTrigger className="w-28" disabled={isPending}>
                <SelectValue placeholder="서버" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(SERVER_MAP).map((server) => (
                  <SelectItem key={server.id} value={server.id}>
                    {server.display}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              name="nickname"
              className="flex-1"
              placeholder="닉네임"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              disabled={isPending}
            />
          </div>
          <div className="flex justify-end">
            <Button
              onClick={handleSearch}
              disabled={isPending}
              className="w-[80px] flex justify-center items-center"
            >
              {isPending ? <Loader2 className="animate-spin" /> : "가져오기"}
            </Button>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
