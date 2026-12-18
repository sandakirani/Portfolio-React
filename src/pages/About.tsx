import { User, Target, Compass, Rocket } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const aboutCards = [
  {
    title: "Who I Am",
    icon: User,
    content: (
      <>
        I&apos;m{" "}
        <span className="text-amber-200 font-semibold">Vihangi Sandakirani</span>
        , a fourth-year undergraduate in Electronic and Computer Science. I&apos;m
        deeply passionate about the intersection of{" "}
        <span className="text-amber-300 font-semibold">
          Artificial Intelligence
        </span>{" "}
        and{" "}
        <span className="text-amber-200 font-semibold">UI/UX Design</span>—believing
        exceptional technology should seamlessly blend powerful intelligence
        with intuitive, human-centered interfaces.
      </>
    ),
  },
  {
    title: "Current Focus",
    icon: Target,
    content: (
      <>
        I&apos;m focused on{" "}
        <span className="text-amber-300 font-semibold">
          machine learning model development
        </span>{" "}
        and{" "}
        <span className="text-amber-200 font-semibold">
          user-centered design principles
        </span>
        . My work centers on building AI-powered applications that are genuinely
        delightful to interact with, translating complex systems into clean,
        accessible interfaces.
      </>
    ),
  },
  {
    title: "Vision",
    icon: Compass,
    content: (
      <>
        I envision a future where{" "}
        <span className="text-amber-300 font-semibold">AI technology</span> and{" "}
        <span className="text-amber-200 font-semibold">craft-driven design</span>{" "}
        exist in harmony—bridging sophisticated algorithms and meaningful human
        experiences to create software that feels like a natural extension of
        thought.
      </>
    ),
  },
  {
    title: "Mission",
    icon: Rocket,
    content: (
      <>
        My mission is to make AI approachable through{" "}
        <span className="text-amber-300 font-semibold">
          intuitive, empathetic design
        </span>
        . By combining solid engineering foundations with deep user empathy, I
        aim to build real-world digital products that are powerful, simple, and
        impactful.
      </>
    ),
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Intelligence with Design Empathy"
          subtitle="Combining Electronic & Computer Science fundamentals with AI/ML engineering, UI/UX craft, and 3D visual storytelling."
        />

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          data-aos="fade-up"
        >
          {aboutCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-300 group-hover:bg-amber-400/20 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-stone-300/90 leading-relaxed">
                  {card.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
