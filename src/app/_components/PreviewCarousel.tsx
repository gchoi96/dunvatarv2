"use client";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/_components/ui/carousel";
import { Card } from "@/app/_components/ui/card";
import { useFeaturedItems } from "@/hooks/api";
import Link from "next/link";

export default function PreviewCarousel() {
  const { data } = useFeaturedItems();

  return (
    <div className="flex items-center justify-center px-6 sm:px-0">
      <Carousel className="w-full max-w-xs">
        <CarouselContent className="flex justify-center">
          {data &&
            data.map(({ id }, index) => (
              <CarouselItem key={index}>
                <Link href={`/detail/${id}`}>
                  <Card className="flex items-center justify-center">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_THUMBNAIL_URL}/${id}.png`}
                      alt={id}
                      width={200}
                      height={230}
                      className="object-contain"
                    />
                  </Card>
                </Link>
              </CarouselItem>
            ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
