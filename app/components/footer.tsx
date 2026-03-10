"use client";

import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
    {
        icon: Github,
        href: "https://github.com/username",
        label: "GitHub",
    },
    {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/iqbal-fadhila-rahman/",
        label: "LinkedIn",
    },
    {
        icon: Mail,
        href: "mailto:youremail@gmail.com",
        label: "Email",
    },
];

export default function Footer() {
    return (
        <footer
            className="h-14 px-6 flex items-center justify-between
                       bg-[var(--backgroud)] text-[var(--foreground
foreground)]
                       border-t border-[var(--backgroud)]/10 dark:border-[var(--foreground
foreground)]/10"
        >
            {/* LEFT */}
            <p className="text-sm opacity-60 whitespace-nowrap">
                © {new Date().getFullYear()} Iqbal Fadhila Rahman — Software
                Engineer
            </p>

            {/* RIGHT */}
            <div className="flex items-center gap-4">
                {socials.map(({ icon: Icon, href, label }) => (
                    <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="p-2 rounded-full
                                   hover:bg-[var(--backgroud)]/10 dark:hover:bg-[var(--foreground
foreground)]/10
                                   transition"
                    >
                        <Icon size={18} />
                    </a>
                ))}
            </div>
        </footer>
    );
}
