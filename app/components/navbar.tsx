"use client";

import { useTheme } from "next-themes";
import {
    Home,
    User,
    Briefcase,
    Mail,
    Sun,
    Moon,
    School,
    Building,
    Building2,
    Code,
    Award,
    FolderCode,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const navItems = [
    { id: "home", icon: Home },
    { id: "about", icon: User },
    { id: "education", icon: School },
    { id: "work", icon: Building },
    { id: "non-formal-education", icon: Building2 },
    { id: "skill", icon: Code },
    { id: "certification", icon: Award },
    { id: "projects", icon: FolderCode },
];

export default function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [visible, setVisible] = useState(true);

    const lastScrollY = useRef(0);

    /* -------------------- MOUNT -------------------- */
    useEffect(() => {
        setMounted(true);
    }, []);

    /* -------------------- SCROLL SPY -------------------- */
    useEffect(() => {
        if (!mounted) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.6 },
        );

        navItems.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [mounted]);

    /* -------------------- AUTO HIDE -------------------- */
    useEffect(() => {
        if (!mounted) return;

        const onScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                setVisible(true);
            } else if (currentScrollY > lastScrollY.current) {
                setVisible(false); // scroll down
            } else {
                setVisible(true); // scroll up
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [mounted]);

    if (!mounted) return null;

    const isDark = theme === "dark";

    return (
        <AnimatePresence>
            {visible && (
                <motion.nav
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 40, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
                >
                    <div
                        className="flex items-center gap-2 px-3 py-2
                       rounded-full border shadow-lg
                       bg-[var(--background)] text-[var(--foreground)]
                       backdrop-blur"
                    >
                        {/* NAV ICONS */}
                        {navItems.map(({ id, icon: Icon }) => (
                            <button
                                key={id}
                                onClick={() =>
                                    document
                                        .getElementById(id)
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                                className={`p-2 rounded-full transition
                  ${
                      activeSection === id
                          ? "bg-[var(--background)] text-[var(--foreground)] dark:bg-[var(--foreground)] dark:text-[var(--background)]"
                          : "opacity-60 hover:opacity-100"
                  }`}
                                aria-label={id}
                            >
                                <Icon size={18} />
                            </button>
                        ))}

                        <div className="w-px h-6 bg-[var(--background)]/20 dark:bg-[var(--foreground)]/20 mx-1" />

                        {/* THEME TOGGLE */}
                        <button
                            onClick={() => setTheme(isDark ? "light" : "dark")}
                            className="relative p-2 rounded-full opacity-70 hover:opacity-100"
                            aria-label="Toggle Theme"
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                {isDark ? (
                                    <motion.div
                                        key="moon"
                                        initial={{
                                            rotate: -90,
                                            scale: 0.5,
                                            opacity: 0,
                                        }}
                                        animate={{
                                            rotate: 0,
                                            scale: 1,
                                            opacity: 1,
                                        }}
                                        exit={{
                                            rotate: 90,
                                            scale: 0.5,
                                            opacity: 0,
                                        }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Moon size={18} />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="sun"
                                        initial={{
                                            rotate: 90,
                                            scale: 0.5,
                                            opacity: 0,
                                        }}
                                        animate={{
                                            rotate: 0,
                                            scale: 1,
                                            opacity: 1,
                                        }}
                                        exit={{
                                            rotate: -90,
                                            scale: 0.5,
                                            opacity: 0,
                                        }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Sun size={18} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}
