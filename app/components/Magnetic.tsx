"use client";
import { useRef } from "react";
import { motion } from "framer-motion";

export default function Magnetic({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    function handleMove(e: React.MouseEvent) {
        const rect = ref.current!.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        ref.current!.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    }

    function reset() {
        ref.current!.style.transform = "translate(0px,0px)";
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            className="inline-block transition-transform duration-200"
        >
            {children}
        </motion.div>
    );
}
