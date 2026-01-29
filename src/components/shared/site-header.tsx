import { SparklesText } from "@/components/ui/sparkles-text";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

type SiteHeaderProps = ComponentPropsWithoutRef<"header">;

const SiteHeader = ({ className, ...props }: SiteHeaderProps) => {
  const { toggleSidebar } = useSidebar();

  return (
    <header
      className={cn(
        "w-full h-(--header-height) font-title relative flex justify-center px-4 items-center gap-4 border-b",
        className,
      )}
      {...props}
    >
      <div></div>
      <div className="flex gap-10">
        <SparklesText
          duration={3}
          className="text-3xl md:text-4xl cursor-pointer"
        >
          Wall Frame Photo
        </SparklesText>
        {/* <h1 className="text-4xl md:text-5xl font-semibold">Wall Frame Photo</h1> */}
      </div>
      <div className="flex gap-4 items-center absolute right-4">
        <Button
          className="h-8 w-8"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
        >
          <Sidebar />
        </Button>
      </div>
    </header>
  );
};

export default SiteHeader;
