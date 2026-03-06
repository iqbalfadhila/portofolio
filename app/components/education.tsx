"use client";

import { motion, type Variants } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const education = [
    {
        school: "IPB UNIVERSITY",
        location: "Bogor, Indonesia",
        year: "2021 - 2025",
        degree: "Bachelor of Applied Science in Software Engineering Technology",
        gpa: "3.53 / 4.00",
    },
    {
        school: "SMK WIKRAMA BOGOR",
        location: "Bogor, Indonesia",
        year: "2018 - 2021",
        degree: "Software Engineering",
        gpa: "",
    },
];

const container: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.25 },
    },
};

const item: Variants = {
    hidden: { opacity: 0, x: -40 },
    show: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function EducationTimeline() {
    return (
        <section
            id="education"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--background)] text-[var(--foreground)] overflow-hidden"
        >
            {/* glow background accent */}
            <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-3xl rounded-full -top-40 -left-40" />
            <div className="absolute w-[500px] h-[500px] bg-purple-500/10 blur-3xl rounded-full -bottom-40 -right-40" />

            <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
                        Education
                    </h2>
                </motion.div>

                {/* Timeline */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="relative pl-8 border-l border-white/15"
                >
                    {education.map((itemData, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="relative mb-14 group"
                        >
                            {/* glowing timeline dot */}
                            <span
                                className="absolute -left-[41px] top-2
                                           w-5 h-5 rounded-full
                                           bg-gradient-to-br from-cyan-400 to-blue-500
                                           shadow-[0_0_15px_rgba(56,189,248,0.8)]
                                           group-hover:scale-125 transition"
                            />

                            {/* Card */}
                            <div
                                className="p-7 rounded-2xl border border-white/10
                                           backdrop-blur-md
                                           bg-white/5
                                           hover:bg-white/10
                                           transition-all duration-300
                                           hover:-translate-y-1
                                           hover:shadow-xl hover:shadow-cyan-500/10"
                            >
                                {/* Header */}
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                                    <div className="flex items-center gap-2 text-lg font-semibold">
                                        <GraduationCap size={20} />
                                        {itemData.school}
                                        <span className="opacity-60 text-base font-normal">
                                            — {itemData.location}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-1 text-sm opacity-70">
                                        <Calendar size={15} />
                                        {itemData.year}
                                    </div>
                                </div>

                                {/* Degree */}
                                <p className="opacity-90 text-[15px]">
                                    {itemData.degree}
                                </p>

                                {/* GPA */}
                                {itemData.gpa && (
                                    <p className="mt-2 text-sm text-cyan-400 font-medium">
                                        GPA {itemData.gpa}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
