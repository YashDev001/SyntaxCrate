"use client";
import { createContext, useContext, useEffect, useState } from "react";
const ThemeContext = createContext({
    theme: "dark",
    toggleTheme: () => { },
});
function getInitialTheme() {
    if (typeof window === "undefined")
        return "dark";
    const stored = localStorage.getItem("syntaxcrate-theme");
    if (stored === "light" || stored === "dark")
        return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme);
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("syntaxcrate-theme", theme);
    }, [theme]);
    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };
    return (<ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>);
}
export function useTheme() {
    return useContext(ThemeContext);
}
