import { lookApi } from "@/lib/api";
import DetailClientComponent from "./_components/DetailClientComponent";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const response = await lookApi.getLookDetail((await params).id as string);
  return {
    title: `${response.data.title} 룩 정보 | 던바타`,
    description: Object.values(response.data.lookAvatarParts)
      .map((el) => el.avatarPart.name)
      .join("/"),
    openGraph: {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_THUMBNAIL_URL}/${response.data.id}.png`,
          alt: "룩 이미지",
        },
      ],
    },
  };
}

export default async function DetailPage({ params }: Props) {
  const { id } = await params;
  return <DetailClientComponent id={id} />;
}
