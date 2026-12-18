import {
  Box,
  Code,
  Layout,
  Smartphone,
  Brain,
  Zap,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const services = [
  {
    title: "AI / ML Engineering",
    description:
      "Developing, training, and optimizing computer vision and machine learning pipelines for real-time applications and virtual try-on systems.",
    icon: Brain,
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "MediaPipe"],
  },
  {
    title: "UI / UX Design",
    description:
      "Designing intuitive, research-backed user interfaces, design systems, and interactive prototypes for web dashboards and mobile apps.",
    icon: Layout,
    tags: ["Figma", "Design Systems", "Prototyping", "Canva"],
  },
  {
    title: "Frontend Web Development",
    description:
      "Building responsive, accessible, and scalable modern web applications with clean component architectures and smooth interactions.",
    icon: Code,
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "3D & Interactive Visuals",
    description:
      "Crafting expressive 3D assets, character motion rigs, and interactive visual experiences tailored for modern apps and digital storytelling.",
    icon: Box,
    tags: ["Blender", "3D Modeling", "Motion Rigging"],
  },
  {
    title: "Mobile App Development",
    description:
      "Engineering native Android and cross-platform mobile applications with clean local persistence and responsive layouts.",
    icon: Smartphone,
    tags: ["Kotlin", "Android Studio", "React Native"],
  },
  {
    title: "Algorithmic Problem Solving",
    description:
      "Applying strong mathematical and logical reasoning to architect efficient algorithms, data workflows, and reliable software systems.",
    icon: Zap,
    tags: ["Algorithms", "Data Analysis", "System Logic"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Capabilities"
          title="Services &amp; Core Expertise"
          subtitle="Multidisciplinary capabilities spanning intelligent systems, visual product design, and full-stack software delivery."
        />

        {/* Open Architectural Grid (Top hairline accent, no card box backgrounds) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12"
          data-aos="fade-up"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group flex flex-col justify-between border-t border-white/15 hover:border-amber-400/70 pt-7 transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-full border border-amber-400/30 flex items-center justify-center text-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm text-stone-300/90 leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium text-amber-200/90 border border-amber-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
