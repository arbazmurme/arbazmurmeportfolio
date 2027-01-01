// app/components/ThemeToggleButton.jsx

"use client";

import { useTheme } from "../context/ThemeContext";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className="flex items-center justify-center p-2 sm:p-2.5 bg-white/90 dark:bg-gray-800/90 border border-gray-300 dark:border-gray-700 shadow-md backdrop-blur-md rounded-full z-50 transition-colors"
    >
      {theme === "light" ? (
        <SunIcon className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
      ) : (
        <MoonIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
      )}
      <span className="sr-only">
        {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      </span>
    </button>
  );
};

export default ThemeSwitcher;
