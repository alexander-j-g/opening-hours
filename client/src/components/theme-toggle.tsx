import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="bg-white dark:bg-black text-black dark:text-white transition-colors duration-200 p-1 hover:scale-105 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="h-2.5 w-2.5" />
      ) : (
        <Sun className="h-2.5 w-2.5" />
      )}
    </button>
  );
}