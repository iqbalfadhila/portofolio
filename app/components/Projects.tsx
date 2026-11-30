"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const container: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.2,
        },
    },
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

const projects = [
    // {
    //     title: "Sukaquail",
    //     description:
    //         "Company profile website for PT Sukaharja Quail Indonesia.",
    //     image: "/projects/CPSQI.png",
    //     tech: ["Node.Js", "Express.Js", "React.Js", "MySQL"],
    //     github: "#",
    //     demo: "https://sukaquail.com",
    // },
    {
        title: "ERP",
        description:
            "ERP system for managing reimbursement, sales, and inventory.",
        image: "/projects/project2.jpg",
        tech: ["Java", "Spring Boot", "React.Js"],
        github: "#",
        demo: "#",
    },
    {
        title: "Employee Attendance",
        description: "Web-based system for tracking employee attendance.",
        image: "/projects/project3.jpg",
        tech: ["Laravel"],
        github: "#",
        demo: "#",
    },
    {
        title: "Investment Dashboard",
        description:
            "Dashboard for monitoring investment data and performance.",
        image: "/projects/INVESTMENT.png",
        tech: ["Node.Js", "Express.Js", "React.Js", "MySQL"],
        github: "#",
        demo: "#",
    },
    {
        title: "SNI AWARD",
        description:
            "Website for managing and showcasing the SNI Award program.",
        image: "/projects/SNI.PNG",
        tech: ["Laravel", "MySQL"],
        github: "#",
        demo: "#",
    },
    {
        title: "E-Ticketing",
        description:
            "Ticketing system for managing reports and support requests.",
        image: "/projects/project4.jpg",
        tech: ["CodeIgniter 3"],
        github: "#",
        demo: "#",
    },
    {
        title: "Billie-JOE",
        description: "Personal profile website about Billie Joe.",
        image: "/projects/BILLIEJOE.png",
        tech: ["HTML", "CSS", "JS"],
        github: "#",
        demo: "#",
    },
    {
        title: "JUDE",
        description:
            "Marketplace application for selling digital design assets.",
        image: "/projects/project4.jpg",
        tech: ["Node.Js", "Express.Js", "Flutter"],
        github: "#",
        demo: "#",
    },
];

export default function ProjectS() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "start",
    });

    // autoplay
    useEffect(() => {
        if (!emblaApi) return;

        const autoplay = setInterval(() => {
            emblaApi.scrollNext();
        }, 4000);

        return () => clearInterval(autoplay);
    }, [emblaApi]);

    return (
        <section
            id="projects"
            className="relative min-h-screen snap-start flex items-center
                       bg-[var(--foreground)] text-[var(--background)]
                       py-28 overflow-hidden"
        >
            {/* ambient glow */}
            <div className="absolute w-[550px] h-[550px] bg-cyan-500/20 blur-[140px] -left-40 top-0" />
            <div className="absolute w-[550px] h-[550px] bg-purple-500/20 blur-[140px] -right-40 bottom-0" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                >
                    {/* Title */}
                    <motion.h2
                        variants={card}
                        className="text-4xl font-bold mb-16 text-center"
                    >
                        Projects
                    </motion.h2>

                    {/* Carousel */}
                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex">
                            {projects.map((project, index) => (
                                <div
                                    key={index}
                                    className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] p-4"
                                >
                                    <motion.div
                                        variants={card}
                                        className="group relative h-full rounded-3xl overflow-hidden
                                               bg-white/5 backdrop-blur-xl
                                               border border-white/15
                                               transition
                                               hover:border-cyan-400/60
                                               hover:shadow-[0_0_45px_rgba(34,211,238,0.25)]"
                                    >
                                        {/* Image */}
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className=" w-full h-48 object-cover transition duration-500 group-hover:scale-110 "
                                            />

                                            {/* gradient overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition " />
                                        </div>

                                        {/* Content */}
                                        <div className="p-5 flex flex-col h-[220px]">
                                            <h3 className="text-lg font-semibold">
                                                {project.title}
                                            </h3>

                                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 flex-grow">
                                                {project.description}
                                            </p>

                                            {/* Tech stack */}
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {project.tech.map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className="text-xs px-2 py-1 "
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Buttons */}
                                            <div className="flex gap-3 mt-4">
                                                <a
                                                    href={project.github}
                                                    className="
                        flex items-center gap-1
                        text-sm
                        text-gray-600
                        hover:text-black
                        dark:hover:text-white
                        "
                                                >
                                                    <Github size={16} />
                                                    Code
                                                </a>

                                                <a
                                                    href={project.demo}
                                                    className="
                        flex items-center gap-1
                        text-sm
                        text-blue-500
                        hover:text-blue-600
                        "
                                                >
                                                    <ExternalLink size={16} />
                                                    Live
                                                </a>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
