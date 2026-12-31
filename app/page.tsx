import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import Blueprint from "@/components/Blueprint";
import Experience from "@/components/Experience";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WeekBoard from "@/components/WeekBoard";

export default function Home() {
    return (
        <MotionProvider>
            <Nav />
            <main>
                <Hero />
                <WeekBoard />
                <Stack />
                <Projects />
                <Blueprint />
                <Experience />
                <Writing />
                <Contact />
            </main>
            <Footer />
        </MotionProvider>
    );
}
