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
import useSelectedWallStore from "@/store/wall-store";
import { walls, frames, photos } from "@/lib/data";
import useSelectedPhotoStore from "@/store/photo-store";
type EditorSidebarProps = React.ComponentProps<typeof Sidebar>;

const EditorSidebar = (props: EditorSidebarProps) => {
  const setSelectedWall = useSelectedWallStore(
    (state) => state.setSelectedWall,
  );

  const setSelectedPhoto = useSelectedPhotoStore(
    (state) => state.setSelectedPhoto,
  );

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
                  onClick={() => {
                    setSelectedWall(wall);
                  }}
                  key={wall.id}
                  src={wall.imageSrc}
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
                  src={frame.imageSrc}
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
                  onClick={() => {
                    setSelectedPhoto(photo);
                  }}
                  key={photo.id}
                  src={photo.imageSrc}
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
