"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function ThemeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="dark" // 🌙 DEFAULT DARK
            enableSystem={false} // user preference > system
            storageKey="theme" // simpan di localStorage
        >
            {children}
        </NextThemesProvider>
    );
}
