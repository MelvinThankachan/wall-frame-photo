import { ThemeProvider } from "@/components/theme-provider";
import { DarkModeToggle } from "@/components/dark-mode-toggle";

const APP = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="h-dvh w-full flex justify-center items-center gap-10 flex-col relative">
        <h1 className="text-5xl">Welcome to Wall Frame Photo Visualizer!</h1>
        <img
          className="h-50 w-50"
          src="/framed-picture.svg"
          alt="framed-picture"
        />
        <DarkModeToggle className="absolute top-4 right-4" />
      </div>
    </ThemeProvider>
  );
};

export default APP;
