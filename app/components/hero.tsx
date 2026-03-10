"use client";

import { motion, type Variants } from "framer-motion";
import { Github, Linkedin, Instagram, Twitter } from "lucide-react";
import { useEffect, useState } from "react";

const socials = [
    { name: "GitHub", icon: Github, url: "https://github.com/username" },
    {
        name: "LinkedIn",
        icon: Linkedin,
        url: "https://linkedin.com/in/username",
    },
    {
        name: "Instagram",
        icon: Instagram,
        url: "https://instagram.com/username",
    },
    { name: "Twitter", icon: Twitter, url: "https://twitter.com/username" },
];

const container: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.2,
        },
    },
};

const item: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

/* ---------------- PARALLAX HOOK ---------------- */
function useParallax(strength = 40) {
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const move = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth - 0.5) * strength;
            const y = (e.clientY / window.innerHeight - 0.5) * strength;
            setOffset({ x, y });
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, [strength]);

    return offset;
}

export default function Hero() {
    const { x, y } = useParallax(50);

    return (
        <section
            id="home"
            className="relative min-h-screen snap-start flex items-center justify-center overflow-hidden
                       bg-[var(--background)] text-[var(--foreground)]"
        >
            {/* PARALLAX BLOBS */}
            <motion.div
                style={{ x, y }}
                animate={{ y: [0, -25, 0] }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute w-[520px] h-[520px] bg-cyan-500/20 rounded-full blur-3xl -top-40 -left-40"
            />

            <motion.div
                style={{ x: x * -1, y: y * -1 }}
                animate={{ y: [0, 25, 0] }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute w-[420px] h-[420px] bg-purple-500/20 rounded-full blur-3xl -bottom-32 -right-32"
            />

            {/* DEPTH OVERLAY */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_70%)]" />

            {/* CONTENT */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="relative z-10 text-center px-6"
            >
                <motion.p
                    variants={item}
                    className="uppercase tracking-[0.35em] text-xs opacity-50 mb-4"
                >
                    Portfolio
                </motion.p>

                <motion.h1
                    variants={item}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                >
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-[length:200%_200%] animate-gradient bg-clip-text text-transparent">
                        Iqbal Fadhila Rahman
                    </span>
                </motion.h1>

                <motion.p variants={item} className="text-lg opacity-70 mb-10">
                    Software Engineer
                </motion.p>

                {/* CTA */}
                <motion.div variants={item}>
                    <a
                        href="#projects"
                        className="group inline-block px-8 py-3 rounded-full
                                   bg-gradient-to-r from-cyan-500 to-blue-600
                                   text-white font-medium
                                   shadow-lg shadow-cyan-500/20
                                   transition-all duration-300
                                   hover:scale-105 hover:shadow-cyan-400/40"
                    >
                        <span className="group-hover:tracking-wider transition-all">
                            View Projects
                        </span>
                    </a>
                </motion.div>

                {/* SOCIALS */}
                <motion.div
                    variants={item}
                    className="flex justify-center gap-5 mt-12"
                >
                    {socials.map(({ name, icon: Icon, url }) => (
                        <motion.a
                            key={name}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.25, y: -4 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="p-3 rounded-full border border-white/10
                                       hover:border-cyan-400
                                       hover:shadow-[0_0_30px_rgba(34,211,238,0.8)]
                                       transition backdrop-blur-md"
                            aria-label={name}
                        >
                            <Icon size={20} />
                        </motion.a>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
}
