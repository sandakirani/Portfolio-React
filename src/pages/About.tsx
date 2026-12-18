import { Brain, Layout, Code2, Sparkles } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const pillars = [
  {
    title: "AI & Computer Vision",
    icon: Brain,
    summary:
      "Building practical machine learning pipelines and real-time vision applications.",
  },
  {
    title: "UI / UX & 3D Craft",
    icon: Layout,
    summary:
      "Designing intuitive, human-centered interfaces and expressive 3D visual experiences.",
  },
  {
    title: "Full-Stack Systems",
    icon: Code2,
    summary:
      "Engineering reliable web, mobile, and desktop applications from backend to UI.",
  },
  {
    title: "Accessible Innovation",
    icon: Sparkles,
    summary:
      "Turning complex technology into simple, meaningful products people enjoy using.",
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
          title="Where Engineering Meets Human Design"
          subtitle="Electronic &amp; Computer Science graduate bridging intelligent systems with thoughtful user experiences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Concise Editorial Bio */}
          <div className="lg:col-span-5">
            <div className="w-12 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-500 mb-6" />
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-semibold text-white leading-snug">
              Designing intelligent software that feels effortless to use.
            </h3>
            <p className="mt-5 text-sm sm:text-base text-stone-300/90 leading-relaxed">
              I&apos;m{" "}
              <span className="text-amber-200 font-semibold">
                Vihangi Sandakirani
              </span>
              , an Electronic and Computer Science graduate awaiting graduation.
              My work sits at the intersection of{" "}
              <span className="text-amber-300 font-semibold">
                Artificial Intelligence
              </span>{" "}
              and{" "}
              <span className="text-amber-200 font-semibold">UI/UX Design</span>.
            </p>
            <p className="mt-4 text-sm sm:text-base text-stone-400 leading-relaxed">
              Whether training computer vision models or crafting clean Figma
              interfaces, I focus on clarity, usability, and real-world impact.
            </p>
          </div>

          {/* Right Column: Clean 2x2 Scannable Highlights (No long paragraphs, no heavy boxes) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group border-t border-white/15 hover:border-amber-400/60 pt-5 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-9 h-9 rounded-full border border-amber-400/30 flex items-center justify-center text-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950 transition-all duration-200">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    {pillar.summary}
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
