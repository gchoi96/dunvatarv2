import { getItemIconUrl } from "@/app/spec/utils";
import Image from "next/image";
interface Props {
  id: string;
}
export default function ItemIcon({ id }: Props) {
  return (
    <div className="relative h-12 w-12 overflow-hidden bg-muted">
      <Image src={getItemIconUrl(id)} alt={id} fill className="object-cover" />
    </div>
  );
}
