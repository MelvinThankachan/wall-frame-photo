import { ThemeProvider } from "@/components/theme-provider";
import WallFramePhoto from "@/components/wall-frame-photo";

const APP = () => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <WallFramePhoto />
    </ThemeProvider>
  );
};

export default APP;
