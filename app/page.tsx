import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Portofolio from "./components/portofolio";
import Contact from "./components/contact";
import Footer from "./components/footer";
import type { Metadata } from "next";
import Education from "./components/education";
import WorkExperience from "./components/workExperience";
import NonFormalEducation from "./components/nonFormalEducation";
import Skills from "./components/skill";
import Certification from "./components/certification";
import Reveal from "./components/Reveal";
import Projects from "./components/Projects";

export const metadata: Metadata = {
    title: "Iqbal Fadhila Rahman | Web Developer",
    description: "Portofolio web developer menggunakan Next.js dan Node.js",
};

export default function Home() {
    return (
        <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
            <Navbar />

            <Hero />

            <Reveal delay={0.1}>
                <About />
            </Reveal>
            <Reveal delay={0.2}>
                <Education />
            </Reveal>
            <Reveal delay={0.3}>
                <WorkExperience />
            </Reveal>
            <Reveal delay={0.4}>
                <NonFormalEducation />
            </Reveal>
            <Reveal delay={0.5}>
                <Skills />
            </Reveal>
            <Reveal delay={0.6}>
                <Certification />
            </Reveal>
            <Reveal delay={0.7}>
                <Projects />
            </Reveal>

            <Footer />
        </main>
    );
}
