import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

type WallContainerProps = ComponentPropsWithoutRef<"div"> & {
  src: string;
  alt: string;
};

const WallContainer = ({
  src,
  alt,
  className,
  ...props
}: WallContainerProps) => {
  return (
    <div className={cn("w-10 h-10 cursor-pointer", className)} {...props}>
      <img className="w-full h-full object-contain" src={src} alt={alt} />
    </div>
  );
};

export default WallContainer;
