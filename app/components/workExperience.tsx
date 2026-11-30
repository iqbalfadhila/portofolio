"use client";

import { motion, type Variants } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
    // {
    //     company: "PT Sukaharja Quail Indonesia",
    //     location: "Bogor, Indonesia",
    //     year: "Dec 2024 - Present",
    //     position: "IT STAFF",
    //     points: [
    //         "Collaborated in system architecture planning and development of various internal applications including ERP modules.",
    //         "Built backend services using Node.js, Laravel, and Spring Boot with MySQL.",
    //         "Handled VPS deployment + CI/CD pipelines via GitHub Actions + Docker.",
    //         "Ensured scalability, reliability, and production-ready systems.",
    //     ],
    // },
    // {
    //     company: "PT Sukaharja Quail Indonesia",
    //     location: "Bogor, Indonesia",
    //     year: "Jul 2024 - Dec 2024",
    //     position: "Intern",
    //     points: [
    //         "Developed company profile website + investment dashboard.",
    //         "Designed UI/UX + interactive prototypes using Figma.",
    //         "Integrated frontend + backend with optimized DB performance.",
    //     ],
    // },
    {
        company: "Badan Standardisasi Nasional (BSN)",
        location: "Jakarta, Indonesia",
        year: "Jan 2024 - Jun 2024",
        position: "Intern",
        points: [
            "Built SNI Award web app using Laravel full-stack.",
            "Maintained and enhanced E-Ticketing system (CodeIgniter 3).",
        ],
    },
];

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } },
};

const item: Variants = {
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

export default function WorkExperience() {
    return (
        <section
            id="work"
            className="relative snap-start flex flex-col items-center
                       bg-[var(--foreground)] text-[var(--background)]
                       py-28 overflow-hidden"
        >
            {/* background glow */}
            <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[150px] -left-40 top-0" />
            <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-[150px] -right-40 bottom-0" />

            <div className="max-w-5xl w-full px-6 relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                >
                    <motion.h2
                        variants={item}
                        className="text-4xl font-bold mb-16 text-center"
                    >
                        Work Experience
                    </motion.h2>

                    {/* timeline */}
                    <div className="relative border-l border-white/15 pl-10 space-y-16">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                variants={item}
                                className="relative group"
                            >
                                {/* timeline dot */}
                                <div className="absolute -left-[30px] top-2">
                                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-lg shadow-cyan-500/50" />
                                </div>

                                {/* card */}
                                <div
                                    className="
                                    relative p-7 rounded-3xl
                                    bg-white/5 backdrop-blur-xl
                                    border border-white/15
                                    transition
                                    group-hover:border-cyan-400/60
                                    group-hover:shadow-[0_0_40px_rgba(34,211,238,0.25)]
                                "
                                >
                                    {/* header */}
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
                                        <div className="flex items-center gap-3">
                                            <Briefcase size={20} />
                                            <h3 className="text-xl font-semibold">
                                                {exp.company}
                                            </h3>
                                            <span className="opacity-60">
                                                — {exp.location}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm opacity-70">
                                            <Calendar size={16} />
                                            {exp.year}
                                        </div>
                                    </div>

                                    {/* role */}
                                    <p className="font-medium mb-4 text-cyan-300">
                                        {exp.position}
                                    </p>

                                    {/* bullet list */}
                                    <ul className="space-y-2 opacity-80">
                                        {exp.points.map((point, i) => (
                                            <li key={i} className="flex gap-3">
                                                <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* subtle gradient hover overlay */}
                                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
