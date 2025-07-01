import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { NoticeSection } from "@/components/landing/notice-section";
import PreviewCarousel from "@/components/landing/preview-carousel";

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-8">
      <section className="w-full pt-12 md:pt-24 lg:pt-32 xl:pt-48">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  던바타
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  당신만의 완벽한 아바타 룩을 만들어보세요. 다양한 아바타를
                  조합하고 공유하세요.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/create">
                    시뮬레이션 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/list">룩 목록 보기</Link>
                </Button>
              </div>
            </div>
            <PreviewCarousel />
          </div>
        </div>
      </section>
      <NoticeSection />
    </div>
  );
}
