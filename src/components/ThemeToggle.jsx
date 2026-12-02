import { Moon, Sun } from "lucide-react"
import { useTheme } from "../context/useTheme"

export function ThemeToggle() {
    const { setTheme, theme } = useTheme()

    return (
        <button
            onClick={() => {
                const currentTheme = theme === "system"
                    ? (window.document.documentElement.classList.contains("dark") ? "dark" : "light")
                    : theme
                setTheme(currentTheme === "light" ? "dark" : "light")
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-transparent hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-50 relative"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-slate-900 dark:text-slate-400" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-slate-900 dark:text-slate-50" />
            <span className="sr-only">Toggle theme</span>
        </button>
    )
}
