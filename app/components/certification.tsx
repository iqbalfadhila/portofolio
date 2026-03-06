"use client";

import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";

const certifications = [
    {
        name: "Belajar Fundamental Front-End Web Development",
        issuer: "Dicoding Indonesia",
        location: "Online",
        year: "2023",
        description: [
            "Mempelajari HTML, CSS, dan JavaScript secara mendalam.",
            "Membangun aplikasi web responsif dan modular.",
            "Mengimplementasikan best practice dalam clean code dan performance.",
        ],
        credentialId: "ABC-1234-XYZ",
        technologies: ["HTML", "CSS", "JavaScript", "Web Performance"],
        credentialUrl: "#", // isi jika ada link sertifikat
    },
];

export default function Certification() {
    return (
        <section
            id="certification"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--background)] text-[var(--foreground)]"
        >
            <div className="max-w-5xl mx-auto px-6 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2 className="text-4xl font-bold mb-12 text-center">
                        Certification
                    </h2>

                    <div className="space-y-10">
                        {certifications.map((cert, index) => (
                            <div
                                key={index}
                                className="p-8 rounded-2xl border border-black/10 dark:border-white/10
                                           hover:shadow-lg transition"
                            >
                                {/* Header */}
                                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
                                    <div className="flex items-center gap-2">
                                        <Award size={20} />
                                        <h3 className="text-xl font-semibold">
                                            {cert.name}
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-2 text-sm opacity-70">
                                        <Calendar size={16} />
                                        <span>{cert.year}</span>
                                    </div>
                                </div>

                                {/* Issuer */}
                                <p className="font-medium mb-4 opacity-85">
                                    {cert.issuer} - {cert.location}
                                </p>

                                {/* Description */}
                                <ul className="list-disc pl-6 space-y-2 mb-6 opacity-80">
                                    {cert.description.map((desc, i) => (
                                        <li key={i}>{desc}</li>
                                    ))}
                                </ul>

                                {/* Credential ID */}
                                {cert.credentialId && (
                                    <p className="text-sm opacity-70 mb-4">
                                        <span className="font-medium">
                                            Credential ID:
                                        </span>{" "}
                                        {cert.credentialId}
                                    </p>
                                )}

                                {/* Technologies */}
                                <div>
                                    <span className="font-medium">
                                        Technology / Skills:
                                    </span>
                                    <div className="flex flex-wrap gap-3 mt-3">
                                        {cert.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 text-sm rounded-full
                                                           border border-black/10 dark:border-white/20
                                                           opacity-80"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Optional Credential Link */}
                                {cert.credentialUrl !== "#" && (
                                    <div className="mt-6">
                                        <a
                                            href={cert.credentialUrl}
                                            target="_blank"
                                            className="inline-flex items-center gap-2 text-sm font-medium
                                                       hover:underline"
                                        >
                                            View Credential
                                            <ExternalLink size={16} />
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
