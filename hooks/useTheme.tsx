"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Theme = "tsukuyomi" | "amaterasu";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
  isNight: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "tsukuyomi",
  toggle: () => {},
  isNight: true,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("tsukuyomi");

  useEffect(() => {
    const saved = localStorage.getItem("starry-theme") as Theme | null;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("starry-theme", theme);
  }, [theme]);

  const toggle = () =>
    setTheme((t) => (t === "tsukuyomi" ? "amaterasu" : "tsukuyomi"));

  return (
    <ThemeContext.Provider value={{ theme, toggle, isNight: theme === "tsukuyomi" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
