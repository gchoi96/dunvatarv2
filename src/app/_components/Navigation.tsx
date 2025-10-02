"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/app/_components/ThemeToggle";
import { cn } from "@/lib/utils";
import { CharacterSearchModal } from "@/app/_components/CharacterSearchModal";
import { Button } from "@/app/_components/ui/button";

const navItems = [
  {
    href: "/list",
    label: "룩 목록",
  },
  {
    href: "/create",
    label: "쇼룸",
  },
  {
    href: "/util",
    label: "유틸",
  },
  {
    href: "/spec",
    label: "스펙",
  },
];

export default function Navigation() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background shadow-xs">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
            <span className="sr-only">메뉴 토글</span>
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">던바타</span>
          </Link>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <nav className="flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className={
                  "flex items-center gap-2 text-foreground hover:text-primary"
                }
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:flex items-center">
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-muted-foreground rounded-full pl-3 pr-4 border cursor-pointer"
              onClick={() => setIsSearchModalOpen(true)}
            >
              <Search className="h-4 w-4" />
              <span>
                캐릭터 닉네임으로 <span className="font-bold">{`"룩"`}</span>{" "}
                검색하기
              </span>
            </Button>
          </div>
          <ThemeToggle />
        </div>
      </div>
      <div
        className={cn(
          "sm:hidden fixed inset-0 top-16 z-50 bg-background border-t p-4 transition-transform duration-300",
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="relative flex items-center mb-6">
          <Button
            variant="ghost"
            className="flex items-center gap-2 text-muted-foreground rounded-full pl-3 pr-4 border w-full justify-start"
            onClick={() => {
              setIsSearchModalOpen(true);
              setIsMenuOpen(false);
            }}
          >
            <Search className="h-4 w-4" />
            <span>
              캐릭터 닉네임으로 <span className="font-bold">{`"룩"`}</span>{" "}
              검색하기
            </span>
          </Button>
        </div>
        <nav className="grid gap-4">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="flex items-center gap-3 rounded-full p-3 text-foreground hover:bg-secondary"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <CharacterSearchModal
        open={isSearchModalOpen}
        onOpenChange={setIsSearchModalOpen}
      />
    </header>
  );
}
