"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/app/_components/ui/button";

const themeIconStyle = "h-[1.2rem] w-[1.2rem]";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-full"
      onClick={toggleTheme}
    >
      {theme === "dark" ? (
        <Moon className={themeIconStyle} />
      ) : (
        <Sun className={themeIconStyle} />
      )}
      <span className="sr-only">테마 변경</span>
    </Button>
  );
}
