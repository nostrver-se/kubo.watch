import { Moon, Sun, Github, Twitter } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark(!isDark);
    localStorage.setItem("theme", isDark ? "light" : "dark");
  };

  // Check for saved theme preference or default to light mode
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  return (
    <header className="flex justify-between px-4 py-4 mx-auto sm:px-8 max-w-2xl">
      <nav className="text-gray-700 dark:text-gray-200 flex items-center">
        <Link
          to="/"
          className={`mr-6 hover:text-gray-900 dark:hover:text-white transition-colors ${
            location.pathname === "/" ? "font-bold" : ""
          }`}
        >
          Home
        </Link>
        <Link
          to="/kubo"
          className={`mr-6 hover:text-gray-900 dark:hover:text-white transition-colors ${
            location.pathname === "/kubo" ? "font-bold" : ""
          }`}
        >
          Kubo
        </Link>
        <Link
          to="/about"
          className={`mr-6 hover:text-gray-900 dark:hover:text-white transition-colors ${
            location.pathname === "/about" ? "font-bold" : ""
          }`}
        >
          About
        </Link>
      </nav>
      <div className="flex items-center text-gray-500 space-x-3">
        <a
          className="dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          href="https://twitter.com"
          title="Twitter"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Twitter className="w-5 h-5" />
        </a>
        <a
          className="dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          href="https://github.com/nostrver-se/kubo.watch"
          title="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-5 h-5" />
        </a>
        <button
          onClick={toggleDarkMode}
          className="dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors p-0 border-0 bg-transparent cursor-pointer"
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
