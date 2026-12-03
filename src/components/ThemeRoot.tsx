import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Snowfall, useChristmas } from "@/components/christmas/Christmas";

/** Bereiche, die immer hell bleiben (interne Dashboards) */
export const isLightOnlyPath = (path: string) =>
  /^\/(admin|admin-|dashboard|bewerber-dashboard)/.test(path);

/** Hell/Dunkel für die öffentliche Website – Auswahl wird im Browser gespeichert */
const ThemeRoot = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const christmas = useChristmas();
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="k24-theme"
      forcedTheme={isLightOnlyPath(pathname) ? "light" : undefined}
      disableTransitionOnChange
    >
      {children}
      {christmas && !isLightOnlyPath(pathname) && <Snowfall />}
    </ThemeProvider>
  );
};

export default ThemeRoot;
