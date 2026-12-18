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
    tags: ["Python", "TensorFlow", "PyTorch", "OpenCV", "MediaPipe"],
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
    title: "3D Design & Interactive Web",
    description:
      "Crafting optimized 3D assets, motion rigs, and interactive WebGL/Three.js scenes tailored for modern browsers and apps.",
    icon: Box,
    tags: ["Blender", "Three.js", "3D Modeling", "Unity"],
  },
  {
    title: "Mobile App Development",
    description:
      "Engineering native Android and cross-platform mobile applications with clean local persistence and responsive layouts.",
    icon: Smartphone,
    tags: ["Kotlin", "Android Studio", "React Native", "Expo"],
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

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          data-aos="fade-up"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative flex flex-col justify-between bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:bg-white/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-300 mb-5 group-hover:scale-105 group-hover:bg-amber-400/20 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-sm text-stone-300/90 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-400/10 text-amber-200 border border-amber-400/20"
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
