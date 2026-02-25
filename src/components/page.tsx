import EditorCanvas from "@/components/editor/editor-canvas";
import EditorSidebar from "@/components/editor/editor-sidebar";
import SiteHeader from "@/components/shared/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

const Page = () => {
  return (
    <div className="max-w-dvw overflow-hidden flex flex-col">
      <SidebarProvider defaultOpen={false} className="flex flex-col">
        <SiteHeader />
        <main className="flex flex-1 min-w-0">
          <SidebarInset className="min-w-0">
            <EditorCanvas />
          </SidebarInset>
          <EditorSidebar side="right" variant="floating" />
        </main>
      </SidebarProvider>
    </div>
  );
};

export default Page;
