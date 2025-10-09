import Image from "next/image";
import Link from "next/link";
// import { Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 lg:h-16 lg:flex-row px-6">
        <div className="flex items-center gap-4 flex-col sm:flex-row">
          <Link
            href={process.env.NEXT_PUBLIC_BI_URL ?? ""}
            className="flex items-center gap-1 "
          >
            <span className="text-md text-[#B0AFAF]">Powered by</span>
            <span className="text-md text-[#F7C219]">Neople</span>
            <span className="text-md text-[#474747]">OpenAPI</span>
          </Link>
          {/* <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} dunvatar all rights reserved.
          </p> */}
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link
                target="_blank"
                href="https://discord.gg/s4wrNHTZ
"
              >
                <Image
                  src="/discord.svg"
                  alt="discord_invite"
                  width={24}
                  height={24}
                  className="rounded-xs"
                />
              </Link>
              <Link
                target="_blank"
                href="http://pf.kakao.com/_pnxivn/chat
"
              >
                <Image
                  src="/kakao_bi.png"
                  alt="kakao"
                  width={24}
                  height={24}
                  className="rounded-xs"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
