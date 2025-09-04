import Image from "next/image";
import LoadingSpinner from "@/app/_components/LoadingSpinner";
import { useCreateStore } from "@/stores/createStore";
export default function AvatarSelectPreview() {
  const previewImage = useCreateStore((state) => state.previewImage);
  return (
    <div className="w-full h-[30vh] p-[5px]">
      <div className="twitter-card w-full h-full relative">
        {previewImage ? (
          <Image
            src={previewImage}
            alt={`createLookPreview`}
            fill
            sizes="(max-width: 768px) 100%, (max-width: 1200px) 100%, 100%"
            className="object-contain"
          />
        ) : (
          <LoadingSpinner className="w-full h-full" />
        )}
      </div>
    </div>
  );
}
