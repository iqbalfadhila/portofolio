"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "Landing Page Startup",
        desc: "Landing page modern dengan Next.js dan Tailwind.",
        image: "/projects/project-1.jpg",
        demo: "#",
        github: "#",
    },
    {
        title: "Web Dashboard",
        desc: "Dashboard admin dengan autentikasi dan chart.",
        image: "/projects/project-2.jpg",
        demo: "#",
        github: "#",
    },
    {
        title: "Company Profile",
        desc: "Website company profile responsif dan SEO friendly.",
        image: "/projects/project-3.jpg",
        demo: "#",
        github: "#",
    },
];

export default function Portfolio() {
    return (
        <section
            id="portfolio"
            className="relative min-h-screen flex items-center
                       bg-[var(--background)] text-[var(--foreground)]"
        >
            <div className="max-w-6xl mx-auto px-6 w-full">
                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Portofolio</h2>
                    <p className="max-w-xl opacity-70">
                        Beberapa project yang pernah saya kerjakan, fokus pada
                        performa, desain modern, dan pengalaman pengguna.
                    </p>
                </motion.div>

                {/* GRID */}
                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative rounded-2xl overflow-hidden
                                       border border-[var(--background)]/10 dark:border-[var(--foreground)]/10"
                        >
                            {/* IMAGE */}
                            <div className="aspect-video bg-[var(--background)]/5 dark:bg-[var(--foreground)]/10">
                                {/* Placeholder */}
                            </div>

                            {/* OVERLAY */}
                            <div
                                className="absolute inset-0 flex flex-col justify-end p-6
                                           bg-gradient-to-t from-[var(--background)]/70 to-transparent
                                           opacity-0 group-hover:opacity-100 transition"
                            >
                                <h3 className="text-[var(--foreground)] text-lg font-medium mb-1">
                                    {project.title}
                                </h3>
                                <p className="text-[var(--foreground)]/80 text-sm mb-4">
                                    {project.desc}
                                </p>

                                <div className="flex gap-3">
                                    <a
                                        href={project.demo}
                                        className="p-2 rounded-full bg-[var(--foreground)]/20 hover:bg-[var(--foreground)]/30 transition"
                                        aria-label="Live Demo"
                                    >
                                        <ExternalLink size={16} />
                                    </a>
                                    <a
                                        href={project.github}
                                        className="p-2 rounded-full bg-[var(--foreground)]/20 hover:bg-[var(--foreground)]/30 transition"
                                        aria-label="Source Code"
                                    >
                                        <Github size={16} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
