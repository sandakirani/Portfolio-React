import { User, Target, Compass, Rocket } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const aboutItems = [
  {
    index: "01",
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
    index: "02",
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
    index: "03",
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
    index: "04",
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
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Intelligence with Design Empathy"
          subtitle="Combining Electronic &amp; Computer Science fundamentals with AI/ML engineering and human-centered UI/UX craft."
        />

        {/* Note: No data-aos transform on this grid wrapper so lg:sticky stays pinned during normal page scroll */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Left Column: Sticky on desktop, stays pinned while right column scrolls with page */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 pb-6 lg:pb-0 border-b border-white/10 lg:border-b-0">
            <div className="w-12 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-500 mb-5 sm:mb-6" />
            <blockquote className="font-['Playfair_Display'] text-xl sm:text-3xl lg:text-[2rem] xl:text-4xl font-semibold text-white leading-snug">
              &ldquo;Technology feels effortless when rigorous engineering meets
              thoughtful human design.&rdquo;
            </blockquote>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-stone-400 leading-relaxed">
              From training real-time computer vision pipelines to prototyping
              pixel-accurate Figma systems, I build end-to-end digital products
              designed for clarity and real-world impact.
            </p>
          </div>

          {/* Right Column: Natural flow (no scrollbar) with generous desktop spacing so right side scrolls past sticky left */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-t lg:border-y border-white/10">
            {aboutItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group py-6 sm:py-8 lg:py-12 flex flex-col sm:flex-row gap-3 sm:gap-6 items-start transition-colors"
                >
                  <div className="flex items-center gap-3 shrink-0 sm:w-44">
                    <span className="text-xs font-mono text-amber-300/80">
                      {item.index}
                    </span>
                    <Icon className="w-4 h-4 text-amber-300/80 group-hover:text-amber-300 transition-colors" />
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-stone-300/90 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
