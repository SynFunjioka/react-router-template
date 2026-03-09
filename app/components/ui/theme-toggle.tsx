import { LuMoon, LuSun } from "react-icons/lu";
import { useTheme } from "~/lib/theme-context";
import { Button } from "./button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? <LuMoon size={20} /> : <LuSun size={20}/>}
    </Button>
  );
}
