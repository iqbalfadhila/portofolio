"use client";

import { motion, type Variants } from "framer-motion";
import { Code2, Brain, Languages } from "lucide-react";

const hardSkills = [
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Tailwind CSS",
    "REST API",
    "Git",
];

const softSkills = [
    "Problem Solving",
    "Critical Thinking",
    "Team Collaboration",
    "Communication",
    "Time Management",
    "Adaptability",
];

const languages = [
    { name: "Indonesian", level: "Active" },
    { name: "English", level: "Passive" },
];

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18 } },
};

const card: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Skills() {
    return (
        <section
            id="skill"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--foreground)] text-[var(--background)]
                       py-28 overflow-hidden"
        >
            {/* ambient glow */}
            <div className="absolute w-[550px] h-[550px] bg-cyan-500/20 blur-[140px] -left-40 top-0" />
            <div className="absolute w-[550px] h-[550px] bg-purple-500/20 blur-[140px] -right-40 bottom-0" />

            <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                >
                    <motion.h2
                        variants={card}
                        className="text-4xl font-bold mb-16 text-center"
                    >
                        Skills
                    </motion.h2>

                    <div className="grid md:grid-cols-3 gap-10">
                        {/* HARD SKILLS */}
                        <motion.div
                            variants={card}
                            className="group relative p-8 rounded-3xl
                                       bg-white/5 backdrop-blur-xl
                                       border border-white/15
                                       transition
                                       hover:border-cyan-400/60
                                       hover:shadow-[0_0_45px_rgba(34,211,238,0.25)]"
                        >
                            <div className="flex items-center gap-3 mb-7">
                                <Code2 size={22} />
                                <h3 className="text-xl font-semibold">
                                    Hard Skills
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {hardSkills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 text-sm rounded-full
                                                   bg-white/5
                                                   border border-white/10
                                                   hover:border-cyan-400
                                                   hover:shadow-[0_0_18px_rgba(34,211,238,0.4)]
                                                   transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div
                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition pointer-events-none
                                            bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"
                            />
                        </motion.div>

                        {/* SOFT SKILLS */}
                        <motion.div
                            variants={card}
                            className="group relative p-8 rounded-3xl
                                       bg-white/5 backdrop-blur-xl
                                       border border-white/15
                                       transition
                                       hover:border-purple-400/60
                                       hover:shadow-[0_0_45px_rgba(168,85,247,0.25)]"
                        >
                            <div className="flex items-center gap-3 mb-7">
                                <Brain size={22} />
                                <h3 className="text-xl font-semibold">
                                    Soft Skills
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {softSkills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 text-sm rounded-full
                                                   bg-white/5
                                                   border border-white/10
                                                   hover:border-purple-400
                                                   hover:shadow-[0_0_18px_rgba(168,85,247,0.4)]
                                                   transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div
                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition pointer-events-none
                                            bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"
                            />
                        </motion.div>

                        {/* LANGUAGES */}
                        <motion.div
                            variants={card}
                            className="group relative p-8 rounded-3xl
                                       bg-white/5 backdrop-blur-xl
                                       border border-white/15
                                       transition
                                       hover:border-blue-400/60
                                       hover:shadow-[0_0_45px_rgba(59,130,246,0.25)]"
                        >
                            <div className="flex items-center gap-3 mb-7">
                                <Languages size={22} />
                                <h3 className="text-xl font-semibold">
                                    Languages
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {languages.map((lang) => (
                                    <span
                                        key={lang.name}
                                        className="px-4 py-2 text-sm rounded-full
                                                   bg-white/5
                                                   border border-white/10
                                                   hover:border-blue-400
                                                   hover:shadow-[0_0_18px_rgba(59,130,246,0.4)]
                                                   transition"
                                    >
                                        {lang.name} — {lang.level}
                                    </span>
                                ))}
                            </div>

                            <div
                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition pointer-events-none
                                            bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-500/5"
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
