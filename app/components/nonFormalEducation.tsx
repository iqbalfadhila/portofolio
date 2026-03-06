"use client";

import { motion, type Variants } from "framer-motion";
import { BookOpen, Calendar } from "lucide-react";

const nonFormalEducation = [
    {
        institution:
            "Bangkit Academy Led by Google, Tokopedia, Gojek, Traveloka",
        location: "Online",
        year: "Aug 2023 - Jan 2024",
        program: "Cloud Computing",
        points: [
            "Completed cloud computing program with real deployment + monitoring experience.",
            "Learned backend, web development, and cloud engineering concepts.",
            "Built projects using Cloud Run, JavaScript, and real cloud environments.",
        ],
    },
];

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18 } },
};

const fadeItem: Variants = {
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

export default function NonFormalEducation() {
    return (
        <section
            id="non-formal-education"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--background)] text-[var(--foreground)]
                       py-28 overflow-hidden"
        >
            {/* ambient gradient glow */}
            <div className="absolute w-[550px] h-[550px] bg-cyan-500/20 blur-[140px] -left-40 top-0" />
            <div className="absolute w-[550px] h-[550px] bg-purple-500/20 blur-[140px] -right-40 bottom-0" />

            <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                >
                    <motion.h2
                        variants={fadeItem}
                        className="text-4xl font-bold mb-16 text-center"
                    >
                        Non-Formal Education
                    </motion.h2>

                    <div className="space-y-14">
                        {nonFormalEducation.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={fadeItem}
                                className="group relative"
                            >
                                {/* gradient accent line */}
                                <div
                                    className="absolute left-0 top-0 h-full w-[3px]
                                                bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500
                                                rounded-full opacity-70"
                                />

                                {/* card */}
                                <div
                                    className="
                                    ml-6 p-8 rounded-3xl
                                    bg-white/5 backdrop-blur-xl
                                    border border-white/15
                                    transition
                                    group-hover:border-cyan-400/60
                                    group-hover:shadow-[0_0_45px_rgba(34,211,238,0.25)]
                                "
                                >
                                    {/* header */}
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-6">
                                        <div className="flex items-center gap-3">
                                            <BookOpen size={22} />
                                            <h3 className="text-xl font-semibold leading-snug">
                                                {item.institution}
                                            </h3>
                                            <span className="opacity-60 text-sm">
                                                — {item.location}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm opacity-70">
                                            <Calendar size={16} />
                                            {item.year}
                                        </div>
                                    </div>

                                    {/* program */}
                                    <p className="mb-5 text-cyan-300 font-medium">
                                        {item.program}
                                    </p>

                                    {/* bullet list */}
                                    <ul className="space-y-3 opacity-80">
                                        {item.points.map((point, i) => (
                                            <li key={i} className="flex gap-3">
                                                <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* hover gradient overlay */}
                                    <div
                                        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition pointer-events-none
                                                    bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
