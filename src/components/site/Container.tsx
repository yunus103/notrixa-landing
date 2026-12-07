import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

// Wide layout frame. Use a narrower max-width on the inner content only where the content needs it.
export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 2xl:max-w-[1520px] min-[120rem]:max-w-[1680px] min-[120rem]:px-16", className)}>{children}</div>;
}
