import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = { children: ReactNode; className?: string };

/** Seitenbreite und Außenabstand an einer Stelle. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[110rem] px-gutter", className)}>
      {children}
    </div>
  );
}
