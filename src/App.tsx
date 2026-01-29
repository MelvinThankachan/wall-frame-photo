import { ThemeProvider } from "@/components/theme-provider";
import Page from "@/components/page";

const APP = () => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <Page />
    </ThemeProvider>
  );
};

export default APP;
