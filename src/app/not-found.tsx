import Link from "next/link";
import { Button } from "./_components/ui/button";

export default function NotFound() {
  return (
    <div className="flex h-[70vh] flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">404</h1>
        <h2 className="text-xl font-medium">페이지를 찾을 수 없습니다</h2>
        <p className="text-muted-foreground">
          요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
        </p>
      </div>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/">홈으로 이동</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/list">룩목록 보기</Link>
        </Button>
      </div>
    </div>
  );
}
