"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--foreground)] text-[var(--background)]"
        >
            <div className="w-full max-w-xl mx-auto px-6">
                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4">Hubungi Saya</h2>
                    <p className="opacity-70">
                        Tertarik bekerja sama atau punya pertanyaan? Silakan
                        kirim pesan.
                    </p>
                </motion.div>

                {/* FORM */}
                <motion.form
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-5"
                >
                    <input
                        type="text"
                        placeholder="Nama"
                        className="w-full p-4 rounded-xl
                                   bg-transparent border
                                   border-[var(--foreground)]/20 dark:border-[var(--background)]/20
                                   focus:outline-none focus:ring-2
                                   focus:ring-[var(--foreground)] dark:focus:ring-[var(--background)]"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-4 rounded-xl
                                   bg-transparent border
                                   border-[var(--foreground)]/20 dark:border-[var(--background)]/20
                                   focus:outline-none focus:ring-2
                                   focus:ring-[var(--foreground)] dark:focus:ring-[var(--background)]"
                    />

                    <textarea
                        placeholder="Pesan"
                        rows={4}
                        className="w-full p-4 rounded-xl
                                   bg-transparent border
                                   border-[var(--foreground)]/20 dark:border-[var(--background)]/20
                                   focus:outline-none focus:ring-2
                                   focus:ring-[var(--foreground)] dark:focus:ring-[var(--background)] resize-none"
                    />

                    <button
                        type="submit"
                        className="w-full py-4 rounded-xl font-medium
                                   bg-[var(--background)] text-[var(--foreground)]
                                   dark:bg-[var(--background)] dark:text-[var(--foreground)]
                                   hover:opacity-90 transition"
                    >
                        Kirim Pesan
                    </button>
                </motion.form>
            </div>
        </section>
    );
}
