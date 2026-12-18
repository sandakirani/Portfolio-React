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
        , an Electronic and Computer Science graduate awaiting graduation. I&apos;m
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
          subtitle="Combining my Electronic and Computer Science degree with AI/ML engineering and human-centered UI/UX craft."
        />

        {/* Note: No data-aos transform on this grid wrapper so lg:sticky stays pinned during normal page scroll */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Sticky on desktop, clean editorial quote on mobile */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 pb-6 lg:pb-0 border-b border-white/10 lg:border-b-0">
            <div className="w-12 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-500 mb-5 sm:mb-6" />
            <blockquote className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-[2rem] xl:text-4xl font-semibold text-white leading-snug">
              &ldquo;Technology feels effortless when rigorous engineering meets
              thoughtful human design.&rdquo;
            </blockquote>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-stone-400 leading-relaxed">
              From training real-time computer vision pipelines to prototyping
              pixel-accurate Figma systems, I build end-to-end digital products
              designed for clarity and real-world impact.
            </p>
          </div>

          {/* Right Column: Gold-rail timeline on mobile (< lg), clean hairline-divided list on desktop (lg+) */}
          <div className="lg:col-span-7 relative border-l border-amber-400/30 pl-6 ml-3 space-y-8 lg:space-y-0 lg:border-l-0 lg:pl-0 lg:ml-0 lg:divide-y lg:divide-white/10 lg:border-y lg:border-white/10">
            {aboutItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative lg:py-12 flex flex-col sm:flex-row gap-2.5 sm:gap-6 items-start transition-colors"
                >
                  {/* Mobile Timeline Node */}
                  <span className="lg:hidden absolute -left-[37px] top-0.5 w-6 h-6 rounded-full bg-[#09090b] border border-amber-400/60 flex items-center justify-center text-amber-300">
                    <Icon className="w-3 h-3" />
                  </span>

                  <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 sm:w-44">
                    <span className="text-xs font-mono text-amber-300/90 px-2 py-0.5 rounded-full border border-amber-400/25 lg:border-0 lg:px-0 lg:py-0">
                      {item.index}
                    </span>
                    <Icon className="hidden lg:inline-block w-4 h-4 text-amber-300/80 group-hover:text-amber-300 transition-colors" />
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
