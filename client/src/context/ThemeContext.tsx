import { createContext, useContext, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light' | 'bold'

interface ThemeContextValue {
  theme: Theme
  setTheme: (t: Theme) => void
  cycleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  setTheme: () => {},
  cycleTheme: () => {},
})

const ORDER: Theme[] = ['dark', 'light', 'bold']

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start from 'dark' so the first client render matches the prerendered HTML,
  // then pick up the saved theme. index.html already set data-theme before paint.
  const [theme, setThemeState] = useState<Theme>('dark')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('rk-theme') as Theme | null
    if (saved && ORDER.includes(saved)) setThemeState(saved)
    setLoaded(true)
  }, [])

  const setTheme = (t: Theme) => {
    setThemeState(t)
    localStorage.setItem('rk-theme', t)
  }

  const cycleTheme = () => {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]
    setTheme(next)
  }

  useEffect(() => {
    if (loaded) document.documentElement.setAttribute('data-theme', theme)
  }, [theme, loaded])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
