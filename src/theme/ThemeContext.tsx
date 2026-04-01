import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";
import { useColorScheme } from "react-native";

export type ThemeType = "light" | "dark";

export interface Colors {
    primary: string;
    background: string;
    card: string;
    text: string;
    subText: string;
    border: string;
    accent: string;
    danger: string;
}

export interface Theme {
    colors: Colors;
    type: ThemeType;
}

const lightColors: Colors = {
    primary: "#f97316",
    background: "#fafafa",
    card: "#ffffff",
    text: "#171717",
    subText: "#52525b",
    border: "#e4e4e7",
    accent: "#3b82f6",
    danger: "#ef4444",
};

const darkColors: Colors = {
    primary: "#ea580c",
    background: "#121212",
    card: "#1e1e1e",
    text: "#f5f5f5",
    subText: "#a1a1aa",
    border: "#27272a",
    accent: "#60a5fa",
    danger: "#f87171",
};

interface ThemeContextProps {
    theme: Theme;
    toggleTheme: () => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const systemColorScheme = useColorScheme();
    const [themeType, setThemeType] = useState<ThemeType>(
        systemColorScheme || "dark",
    );

    useEffect(() => {
        if (systemColorScheme) {
            setThemeType(systemColorScheme);
        }
    }, [systemColorScheme]);

    const toggleTheme = () => {
        setThemeType((prev) => (prev === "light" ? "dark" : "light"));
    };

    const theme: Theme = {
        type: themeType,
        colors: themeType === "light" ? lightColors : darkColors,
    };

    return (
        <ThemeContext.Provider
            value={{ theme, toggleTheme, isDark: themeType === "dark" }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};
