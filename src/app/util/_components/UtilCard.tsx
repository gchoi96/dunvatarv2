import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import Link from "next/link";

import { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
  content: string[];
  buttonText: string;
  href: string;
}

export default function UtilCard({
  icon,
  title,
  description,
  content,
  buttonText,
  href,
}: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="rounded-full bg-primary/10 p-2 w-10 h-10 flex items-center justify-center mb-2">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-3">
        <ul className="list-disc pl-5 space-y-1 text-sm">
          {content.map((el, idx) => (
            <li key={`${title}_${idx}`}>{el}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={href}>{buttonText}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
