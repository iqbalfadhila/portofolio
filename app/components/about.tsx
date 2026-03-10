// "use client";

// import { motion } from "framer-motion";
// import { Code, Layers, Rocket } from "lucide-react";

// const features = [
//     {
//         icon: Code,
//         title: "Clean & Maintainable Code",
//         desc: "Menulis kode yang terstruktur, mudah dibaca, dan scalable untuk jangka panjang.",
//     },
//     {
//         icon: Layers,
//         title: "Modern Web Stack",
//         desc: "Menggunakan teknologi modern seperti Next.js, React, Node.js, dan Tailwind CSS.",
//     },
//     {
//         icon: Rocket,
//         title: "Performance & UX",
//         desc: "Fokus pada performa aplikasi, SEO, dan pengalaman pengguna yang optimal.",
//     },
// ];

// const skills = [
//     "Next.js",
//     "React",
//     "Node.js",
//     "TypeScript",
//     "Tailwind CSS",
//     "REST API",
//     "PostgreSQL",
//     "Git",
// ];

// export default function About() {
//     return (
//         <section
//             id="about"
//             className="relative min-h-screen snap-start flex items-center
//                        bg-[var(--foreground)] text-[var(--background)]"
//         >
//             <div className="max-w-5xl mx-auto px-6 w-full">
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.6, ease: "easeOut" }}
//                     className="grid md:grid-cols-2 gap-16 items-center"
//                 >
//                     {/* LEFT — ABOUT & SKILLS */}
//                     <div>
//                         <h2 className="text-4xl font-bold mb-6">
//                             Tentang Saya
//                         </h2>

//                         <p className="text-lg opacity-85 leading-relaxed mb-6">
//                             Saya seorang{" "}
//                             <span className="font-medium">
//                                 Software Engineer
//                             </span>{" "}
//                             yang berfokus pada pengembangan aplikasi web modern.
//                             Saya terbiasa membangun aplikasi dari sisi frontend
//                             hingga backend menggunakan{" "}
//                             <span className="font-medium">Next.js</span> dan{" "}
//                             <span className="font-medium">Node.js</span>.
//                         </p>

//                         <p className="opacity-75 leading-relaxed mb-8">
//                             Saya menikmati proses mengubah ide menjadi produk
//                             digital yang cepat, scalable, dan mudah digunakan,
//                             dengan perhatian khusus pada kualitas kode dan
//                             pengalaman pengguna.
//                         </p>

//                         {/* SKILLS */}
//                         <div>
//                             <h3 className="font-medium mb-4 opacity-90">
//                                 Tech Stack
//                             </h3>

//                             <div className="flex flex-wrap gap-3">
//                                 {skills.map((skill) => (
//                                     <span
//                                         key={skill}
//                                         className="px-4 py-2 rounded-full text-sm
//                                                    border border-white/20
//                                                    opacity-80 hover:opacity-100 transition"
//                                     >
//                                         {skill}
//                                     </span>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>

//                     {/* RIGHT — VALUE CARDS */}
//                     <div className="grid gap-6">
//                         {features.map(({ icon: Icon, title, desc }) => (
//                             <div
//                                 key={title}
//                                 className="flex gap-4 p-5 rounded-xl
//                                            border border-white/20
//                                            hover:bg-white/5 transition"
//                             >
//                                 <div className="p-3 rounded-lg bg-white/10">
//                                     <Icon size={22} />
//                                 </div>

//                                 <div>
//                                     <h3 className="font-medium mb-1">
//                                         {title}
//                                     </h3>
//                                     <p className="text-sm opacity-75">{desc}</p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </motion.div>
//             </div>
//         </section>
//     );
// }
"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";

const textContainer: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.18 },
    },
};

const textItem: Variants = {
    hidden: { opacity: 0, y: 25 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function About() {
    return (
        <section
            id="about"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--foreground)] text-[var(--background)]
                       overflow-hidden"
        >
            {/* ambient glow lights */}
            <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-[160px] -top-40 -left-40" />
            <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[160px] -bottom-40 -right-40" />

            <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    {/* IMAGE SIDE */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9 }}
                        className="flex justify-center md:justify-start"
                    >
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative group"
                        >
                            {/* rotating gradient border */}
                            <div
                                className="absolute -inset-1 rounded-[70%_30%_40%_60%/60%_40%_60%_40%]
                                            bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-500
                                            opacity-70 blur-md
                                            group-hover:blur-lg
                                            animate-[spin_18s_linear_infinite]"
                            />

                            {/* glass container */}
                            <div
                                className="relative w-80 h-80 md:w-[420px] md:h-[420px]
                                            rounded-[70%_30%_40%_60%/60%_40%_60%_40%]
                                            overflow-hidden
                                            backdrop-blur-2xl
                                            bg-white/10
                                            border border-white/20
                                            shadow-[0_0_60px_rgba(0,0,0,0.4)]"
                            >
                                <Image
                                    src="/foto-profile.png"
                                    alt="Profile"
                                    fill
                                    priority
                                    className="object-cover scale-105 group-hover:scale-110 transition duration-700"
                                    style={{ objectPosition: "center 0%" }}
                                />

                                {/* cinematic overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* TEXT SIDE */}
                    <motion.div
                        variants={textContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                    >
                        <motion.h2
                            variants={textItem}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            About Me
                        </motion.h2>

                        <motion.p
                            variants={textItem}
                            className="text-lg opacity-90 leading-relaxed mb-6"
                        >
                            Software Engineer with experience across the full
                            lifecycle of application development — from system
                            architecture and database design to frontend,
                            backend, testing, and deployment.
                        </motion.p>

                        <motion.p
                            variants={textItem}
                            className="opacity-75 leading-relaxed"
                        >
                            Skilled in PHP, Java, and JavaScript with modern
                            frameworks such as Laravel, Spring Boot, Node.js,
                            Express, and React. Experienced working with SQL and
                            NoSQL databases, CI/CD pipelines, Docker
                            environments, and scalable deployment workflows that
                            ensure reliability, maintainability, and
                            production-grade performance.
                        </motion.p>

                        {/* stat highlights */}
                        {/* <motion.div
                            variants={textItem}
                            className="flex gap-10 mt-10"
                        >
                            {[
                                ["3+", "Years Experience"],
                                ["10+", "Projects Built"],
                                ["5+", "Tech Stack"],
                            ].map(([num, label]) => (
                                <div key={label}>
                                    <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                        {num}
                                    </p>
                                    <p className="text-sm opacity-70">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </motion.div> */}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
