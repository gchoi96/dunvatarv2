"use client";

import { useState } from "react";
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

interface CharacterSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSearch: (server: string, nickname: string) => void;
}

const servers = [
  { value: "anton", label: "안톤" },
  { value: "bakal", label: "바칼" },
  { value: "cain", label: "카인" },
  { value: "diregie", label: "디레지에" },
  { value: "hilder", label: "힐더" },
  { value: "prey", label: "프레이" },
  { value: "siroco", label: "시로코" },
];

export function CharacterSearchModal({
  open,
  onOpenChange,
  onSearch,
}: CharacterSearchModalProps) {
  const [server, setServer] = useState("anton");
  const [nickname, setNickname] = useState("");

  const handleSearch = () => {
    onSearch(server, nickname);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">룩 가져오기</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-row gap-4">
            <Select value={server} onValueChange={setServer}>
              <SelectTrigger className="w-28">
                <SelectValue placeholder="서버" />
              </SelectTrigger>
              <SelectContent>
                {servers.map((server) => (
                  <SelectItem key={server.value} value={server.value}>
                    {server.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              className="flex-1"
              placeholder="닉네임"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleSearch}>가져오기</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
