import { getLookDetail } from "@/lib/api";
import { ReactNode } from "react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const response = await getLookDetail((await params).id as string);
  return {
    title: `${response.title} 룩 정보 | 던바타`,
    description: Object.values(response.lookAvatarParts)
      .map((el) => el.avatarPart.name)
      .join("/"),
    openGraph: {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_THUMBNAIL_URL}/${response.id}.png`,
          alt: "룩 이미지",
        },
      ],
    },
  };
}

export default function LookDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
