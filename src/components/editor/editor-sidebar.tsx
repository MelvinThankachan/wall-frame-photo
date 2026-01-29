import { X } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import WallContainer from "@/components/editor/wall-container";
import AnimatedThemeToggler from "@/components/ui/animated-theme-toggler";

type EditorSidebarProps = React.ComponentProps<typeof Sidebar>;

const walls = [
  {
    id: "wall-1",
    name: "brown brick wall",
    imageUrl: "/images/walls/brown-brick-wall.webp",
  },
  {
    id: "wall-2",
    name: "white brick wall",
    imageUrl: "/images/walls/white-brick-wall.jpg",
  },
];

const frames = [
  {
    id: "frame-1",
    name: "modern black frame",
    imageUrl: "/images/frames/photo-frame.svg",
  },
];

const photos = [
  {
    id: "photo-1",
    name: "Tiger looking camera",
    imageUrl: "/images/photos/tiger-looking-with-open-mouth.jpg",
  },
  {
    id: "photo-2",
    name: "Tiger in nature",
    imageUrl: "/images/photos/amazing-bengal-tiger-nature.jpg",
  },
];

const EditorSidebar = (props: EditorSidebarProps) => {
  const { toggleSidebar } = useSidebar();
  return (
    <Sidebar
      className="md:top-(--header-height) md:h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="flex justify-end items-center">
            <Button variant={"ghost"} size={"icon"} onClick={toggleSidebar}>
              <X />
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <Accordion type="multiple" defaultValue={["wall"]} className="max-w-lg">
          <AccordionItem value="wall">
            <AccordionTrigger>Wall</AccordionTrigger>
            <AccordionContent className="grid grid-cols-2 gap-2">
              {walls.map((wall) => (
                <WallContainer
                  key={wall.id}
                  src={wall.imageUrl}
                  alt={wall.name}
                  className="w-20 h-20"
                />
              ))}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="frame">
            <AccordionTrigger>Frame</AccordionTrigger>
            <AccordionContent>
              {frames.map((frame) => (
                <WallContainer
                  key={frame.id}
                  src={frame.imageUrl}
                  alt={frame.name}
                  className="w-20 h-20"
                />
              ))}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="photo">
            <AccordionTrigger>Photo</AccordionTrigger>
            <AccordionContent className="grid grid-cols-2 gap-2">
              {photos.map((photo) => (
                <WallContainer
                  key={photo.id}
                  src={photo.imageUrl}
                  alt={photo.name}
                  className="w-20 h-20"
                />
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SidebarContent>
      <SidebarFooter className="flex justify-center items-end">
        <AnimatedThemeToggler />
      </SidebarFooter>
    </Sidebar>
  );
};

export default EditorSidebar;
