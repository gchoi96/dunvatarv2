import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Card } from "./ui/card";

export default function PreviewCarousel() {
  const previewItems = [
    "02129c1b-f91e-4faf-9924-ee02459cc7e3",
    "02129c1b-f91e-4faf-9924-ee02459cc7e3",
    "02129c1b-f91e-4faf-9924-ee02459cc7e3",
  ];
  return (
    <div className="flex items-center justify-center px-6 sm:px-0">
      <Carousel className="w-full max-w-xs">
        <CarouselContent className="flex justify-center">
          {previewItems.map((item, index) => (
            <CarouselItem key={index}>
              <Card className="flex items-center justify-center">
                <Image
                  src={`${process.env.NEXT_PUBLIC_THUMBNAIL_URL}/${item}.png`}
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
