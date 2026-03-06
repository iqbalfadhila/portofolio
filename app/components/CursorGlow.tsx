"use client";
import { useEffect, useState } from "react";

export default function CursorGlow() {
    const [pos, setPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const move = (e: MouseEvent) => {
            setPos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);

    return (
        <div
            className="pointer-events-none fixed z-[999] h-[300px] w-[300px] rounded-full blur-3xl opacity-30 transition-transform duration-150"
            style={{
                left: pos.x - 150,
                top: pos.y - 150,
                background:
                    "radial-gradient(circle, rgba(56,189,248,.6), transparent 70%)",
            }}
        />
    );
}
