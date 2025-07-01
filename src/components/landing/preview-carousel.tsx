import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export default function PreviewCarousel() {
  return (
    <div className="flex items-center justify-center px-6 sm:px-0">
      <Carousel className="w-full max-w-xs">
        <CarouselContent className="flex justify-center">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index}>
              <Card className="flex items-center justify-center">
                <Image
                  src={`https://storage.googleapis.com/dfscouter-avatar/thumbnail/02129c1b-f91e-4faf-9924-ee02459cc7e3.png`}
                  alt={`Avatar ${index + 1}`}
                  width={200}
                  height={230}
                  className="object-contain"
                />
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
