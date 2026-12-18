import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowDownRight, Sparkles, Award } from "lucide-react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

import Header from "../components/Header";
import About from "./About";
import Skills from "./Skills";
import Services from "./Services";
import Projects from "./Projects";
import Certificates from "./Certificates";
import Footer from "../components/Footer";
import profileImage from "../assets/home.png";
import "./Home.css";

const roles = [
  "AI / ML Engineer",
  "UI / UX Designer",
  "3D & Creative Technologist",
];

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });
  }, []);

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const element = document.getElementById(state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="main-container bg-[#09090b] text-stone-100 min-h-screen w-full overflow-x-hidden relative">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/[0.06] blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-yellow-300/[0.04] blur-[130px]" />
      </div>

      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-grid-pattern"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#09090b]/40 to-[#09090b] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & CTA */}
          <div className="lg:col-span-7 text-center lg:text-left hero-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-amber-200 font-medium mb-6 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Electronic &amp; Computer Science Undergraduate</span>
            </div>

            <p className="text-sm sm:text-base uppercase tracking-[0.25em] text-stone-400 font-semibold mb-2">
              Hello, I&apos;m
            </p>

            <h1 className="font-['Playfair_Display'] font-bold text-4xl sm:text-5xl md:text-6xl xl:text-7xl tracking-tight text-white leading-[1.08]">
              Vihangi{" "}
              <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                Sandakirani
              </span>
            </h1>

            {/* Role Pills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mt-6">
              {roles.map((role) => (
                <span
                  key={role}
                  className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-amber-400/10 text-amber-200 border border-amber-400/25"
                >
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-6 text-stone-300/90 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Bridging machine learning intelligence with human-centered UI/UX
              design and interactive 3D experiences to build software that is
              both powerful and intuitive.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 hover:from-amber-200 hover:to-yellow-300 text-stone-950 font-semibold text-sm sm:text-base transition-all duration-200 shadow-[0_0_25px_rgba(251,191,36,0.28)] hover:shadow-[0_0_35px_rgba(251,191,36,0.45)] cursor-pointer"
              >
                View Selected Work
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 hover:border-amber-300/40 font-medium text-sm sm:text-base transition-all duration-200 cursor-pointer"
              >
                Get in Touch
              </button>

              <div className="flex items-center gap-2.5 ml-1">
                <a
                  href="https://www.linkedin.com/in/vihangi-sandakirani"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-full bg-white/[0.04] border border-white/10 text-stone-300 hover:text-amber-300 hover:border-amber-300/40 transition-colors"
                >
                  <FaLinkedinIn className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/sandakirani"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-full bg-white/[0.04] border border-white/10 text-stone-300 hover:text-amber-300 hover:border-amber-300/40 transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end hero-fade-in-delay">
            <div className="relative">
              {/* Outer Ambient Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-amber-400/25 via-yellow-300/10 to-transparent blur-2xl" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 xl:w-[360px] xl:h-[360px] rounded-full p-1.5 bg-gradient-to-tr from-amber-300/60 via-white/15 to-yellow-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#111115] border border-white/10">
                  <img
                    src={profileImage}
                    alt="Vihangi Sandakirani"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Highlight Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#111115]/90 backdrop-blur-xl border border-amber-400/30 shadow-xl whitespace-nowrap">
                <div className="w-7 h-7 rounded-lg bg-amber-400/15 flex items-center justify-center text-amber-300">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-stone-400 leading-none">
                    IEEE SIGHT 2026
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    SDG Sprints Winner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-10">
        <About />
        <Skills />
        <Services />
        <Projects />
        <Certificates />
      </main>

      <div id="contact" className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
