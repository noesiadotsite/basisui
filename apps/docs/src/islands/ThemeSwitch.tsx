import { Segmented } from "@basis-ui/react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useState } from "react";

export type Theme = "system" | "light" | "dark";

/** The switch as drawn. The page renders one static copy per choice, and the head script's choice shows the right one. */
export function ThemeSwitchView({ value, onChoose }: { value: Theme; onChoose(theme: Theme): void }) {
  return (
    <Segmented
      className="site-theme"
      label="Theme"
      size="bar"
      value={value}
      onValueChange={onChoose}
      options={[
        { value: "system", label: <span className="site-theme-word">System</span>, icon: <Monitor aria-hidden /> },
        { value: "light", label: <span className="site-theme-word">Light</span>, icon: <Sun aria-hidden /> },
        { value: "dark", label: <span className="site-theme-word">Dark</span>, icon: <Moon aria-hidden /> },
      ]}
    />
  );
}

/** Light, dark, or the system's. Kept on this device. Rendered only in the browser, starting from the page's choice. */
export default function ThemeSwitch() {
  const root = document.documentElement;
  const [theme, setTheme] = useState<Theme>(() => (root.dataset.siteTheme as Theme | undefined) ?? "system");
  const choose = (next: Theme) => {
    setTheme(next);
    root.dataset.siteTheme = next;
    if (next === "system") {
      delete root.dataset.basisTheme;
      localStorage.removeItem("basis-theme");
    } else {
      root.dataset.basisTheme = next;
      localStorage.setItem("basis-theme", next);
    }
  };
  return <ThemeSwitchView value={theme} onChoose={choose} />;
}
