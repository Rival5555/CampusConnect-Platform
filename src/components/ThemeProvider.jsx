import { useEffect, useState } from "react"
import { ThemeProviderContext } from "../context/theme"

export function ThemeProvider({
    children,
    defaultTheme = "system",
    storageKey = "vite-ui-theme",
}) {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem(storageKey) || defaultTheme
        } catch (error) {
            console.warn('Unable to read saved theme preference', error)
            return defaultTheme
        }
    })

    useEffect(() => {
        const root = window.document.documentElement
        const systemPreference = window.matchMedia("(prefers-color-scheme: dark)")

        const applyTheme = () => {
            root.classList.remove("light", "dark")
            const appliedTheme = theme === "system"
                ? (systemPreference.matches ? "dark" : "light")
                : theme
            root.classList.add(appliedTheme)
        }

        applyTheme()
        if (theme !== "system") return

        systemPreference.addEventListener("change", applyTheme)
        return () => systemPreference.removeEventListener("change", applyTheme)
    }, [theme])

    const value = {
        theme,
        setTheme: (theme) => {
            try {
                localStorage.setItem(storageKey, theme)
            } catch (error) {
                console.warn('Unable to save theme preference', error)
            }
            setTheme(theme)
        },
    }

    return (
        <ThemeProviderContext.Provider {...{ value }}>
            {children}
        </ThemeProviderContext.Provider>
    )
}
