/** Keeps the theme toggle and the page's color scheme in sync. */
import { useLayoutEffect, useState } from "react";
import { IoSunnyOutline, IoMoonOutline } from "react-icons/io5";

/** A saved choice takes precedence over the system preference on first render. */
function getInitialDarkMode() {
  const storedTheme = localStorage.getItem("theme");
  return storedTheme === "dark" ||
    (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
}

/** Lets visitors override the system color scheme and remember their choice. */
export default function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode);

  // Apply the page theme before the browser paints the matching toggle state.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  /** Persist explicit choices so they still win on the next visit. */
  const toggleTheme = () => {
    const nextIsDarkMode = !isDarkMode;
    localStorage.setItem("theme", nextIsDarkMode ? "dark" : "light");
    setIsDarkMode(nextIsDarkMode);
  };

  return (
    <button
    aria-label="Toggle Theme"
    onClick={toggleTheme}>
      {/* Mobile Version */}
      <div className="md:hidden text-zinc-600 dark:text-zinc-400 hover:text-brand-brick-red transition-colors flex items-center justify-center p-2">
        {isDarkMode ? <IoMoonOutline size={24} /> : <IoSunnyOutline size={24} />}
      </div>

      {/* Desktop Version - Toggle button */}
         <div
        className={`hidden md:flex w-14 h-7 rounded-full p-1 items-center shadow-inner transition-colors duration-300  cursor-pointer
          ${isDarkMode ? "bg-zinc-700" : "bg-brand-green"
        }`}
      >
        <div
          className={`w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer transform transition-transform duration-300 ease-in-out
            ${ isDarkMode ? "translate-x-7" : "translate-x-0"
          }`}
        >
          {isDarkMode ? (
            <IoMoonOutline size={12} className="text-zinc-700" />
          ) : (
            <IoSunnyOutline size={12} className="text-brand-green" />
          )}
        </div>
      </div>
    </button>
  );
}
