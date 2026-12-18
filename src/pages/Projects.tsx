import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaFigma } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

type ProjectFilter = "all" | "web-ui" | "mobile-ui" | "python-3d" | "systems";

interface ProjectItem {
  id: string;
  filter: Exclude<ProjectFilter, "all">;
  frame: "browser" | "mobile" | "video" | "standard";
  title: string;
  category: string;
  description: string;
  image?: string;
  video?: string;
  techStack: string[];
  figma?: string;
  github?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "binmatrix-admin",
    filter: "web-ui",
    frame: "browser",
    image: "/projects/binmatrix-admin.png",
    title: "BinMatrix Admin Dashboard",
    category: "Web Dashboard",
    techStack: ["Figma", "Admin Panel", "Analytics", "Driver Management"],
    figma:
      "https://www.figma.com/design/qD7ctUBmdsU1IU4ymW54UW/BinMatrix?node-id=3-2&m=dev&t=jsveygFNVNQ15rp0-1",
    description:
      "Admin dashboard for managing drivers, routes, and real-time waste collection analytics.",
  },
  {
    id: "fashionmirror-admin",
    filter: "web-ui",
    frame: "browser",
    image: "/projects/fashionmirror-admin.png",
    title: "Fashion Mirror Admin UI",
    category: "Admin Dashboard",
    techStack: ["Figma", "Admin Panel", "Analytics", "User Management"],
    figma:
      "https://www.figma.com/design/H8lB0YN04INStfWBEbZnce/Fashion-Mirror?node-id=230-537&m=dev&t=pIQeBR8fZDektlOO-1",
    description:
      "Centralized admin dashboard for managing a virtual try-on fashion platform.",
  },
  {
    id: "fashionmirror-user",
    filter: "web-ui",
    frame: "browser",
    image: "/projects/fashionmirror-user.png",
    title: "Fashion Mirror User Portal",
    category: "User Portal",
    techStack: ["Figma", "User Dashboard", "Profile", "Try-on History"],
    figma:
      "https://www.figma.com/design/H8lB0YN04INStfWBEbZnce/Fashion-Mirror?node-id=98-537&m=dev&t=pIQeBR8fZDektlOO-1",
    description:
      "Customer portal for personalizing profiles and reviewing virtual try-on history.",
  },
  {
    id: "binmatrix-driver",
    filter: "mobile-ui",
    frame: "mobile",
    image: "/projects/binmatrix-driver.png",
    title: "BinMatrix Driver App",
    category: "Mobile UI/UX",
    techStack: ["Figma", "Mobile UI", "Route Navigation", "Collection Status"],
    figma:
      "https://www.figma.com/design/qD7ctUBmdsU1IU4ymW54UW/BinMatrix?node-id=0-1&m=dev&t=jsveygFNVNQ15rp0-1",
    description:
      "Driver mobile interface for optimized route navigation and collection status updates.",
  },
  {
    id: "binmatrix-user",
    filter: "mobile-ui",
    frame: "mobile",
    image: "/projects/binmatrix-user.png",
    title: "BinMatrix User App",
    category: "Mobile UI/UX",
    techStack: ["Figma", "Mobile UI", "Bin Status", "Schedule"],
    figma:
      "https://www.figma.com/design/qD7ctUBmdsU1IU4ymW54UW/BinMatrix?node-id=0-1&m=dev&t=jsveygFNVNQ15rp0-1",
    description:
      "Citizen interface for tracking smart bin capacity, scheduling pickups, and recycling guidance.",
  },
  {
    id: "hand-motion-3d",
    filter: "python-3d",
    frame: "video",
    video: "/projects/3dmodel.mp4",
    title: "3D Hand Motion (Blender + MediaPipe)",
    category: "Computer Vision & 3D",
    techStack: ["Blender", "MediaPipe", "Python", "OpenCV"],
    description:
      "Real-time hand tracking pipeline driving articulated 3D character rigging inside Blender.",
  },
  {
    id: "mobile-shop-ms",
    filter: "systems",
    frame: "standard",
    image: "/projects/mobileshop.jpg",
    title: "Mobile Shop Management System",
    category: "Desktop Application",
    techStack: [".NET", "C#", "MySQL"],
    github: "https://github.com/sandakirani/mobile-shop-management-system",
    description:
      "Inventory, billing, and sales tracking desktop system built with C# .NET and MySQL.",
  },
  {
    id: "cafe-bloom",
    filter: "systems",
    frame: "standard",
    image: "/projects/coffee.jpeg",
    title: "Coffee Shop System (Cafe Bloom)",
    category: "Android Application",
    techStack: ["Kotlin", "SQLite", "Android Studio"],
    github: "https://github.com/sandakirani/CafeBloom",
    description:
      "Native Android cafe ordering and management app powered by Kotlin and SQLite.",
  },
  {
    id: "cellular-world",
    filter: "systems",
    frame: "standard",
    image: "/projects/Celluler.jpg",
    title: "Cellular World Management System",
    category: "Full-Stack Web",
    techStack: ["React", "Spring Boot", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/sandakirani/Cellular-world",
    description:
      "Full-stack web platform with JWT authentication, inventory workflows, and MongoDB persistence.",
  },
];

const FILTERS: { key: ProjectFilter; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "web-ui", label: "Web UI/UX" },
  { key: "mobile-ui", label: "Mobile UI/UX" },
  { key: "python-3d", label: "Python & 3D" },
  { key: "systems", label: "Full-Stack & Systems" },
];

function ProjectMedia({ proj }: { proj: ProjectItem }) {
  const link = proj.figma || proj.github;

  if (proj.frame === "browser" && proj.image) {
    return (
      <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
        <div className="bg-zinc-900/90 px-3 py-2 flex items-center gap-1.5 border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <div className="ml-2 flex-1 bg-zinc-950/70 rounded px-2 py-0.5 text-[10px] text-stone-400 truncate">
            {proj.title.toLowerCase().replace(/\s+/g, "-")}.figma
          </div>
        </div>
        <img
          src={proj.image}
          alt={proj.title}
          className="w-full h-48 object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  if (proj.frame === "mobile" && proj.image) {
    return (
      <div className="h-56 flex items-center justify-center rounded-xl border border-white/10 p-3">
        <div className="relative h-full aspect-[9/16] rounded-[1.5rem] bg-zinc-900 p-1.5 border border-white/15 shadow-2xl overflow-hidden">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-10" />
          <img
            src={proj.image}
            alt={proj.title}
            className="w-full h-full object-cover object-top rounded-[1.15rem] transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  if (proj.frame === "video" && proj.video) {
    return (
      <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
        <video
          src={proj.video}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-56 object-cover"
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="block">
          <img
            src={proj.image}
            alt={proj.title}
            className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </a>
      ) : (
        <img
          src={proj.image}
          alt={proj.title}
          className="w-full h-56 object-cover"
        />
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filter === activeFilter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="A curated mix of UI/UX product designs, computer vision &amp; 3D prototypes, and full-stack software systems."
        />

        {/* Animated Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 sm:mb-14">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-stone-950"
                    : "text-stone-400 border border-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 shadow-[0_0_20px_rgba(251,191,36,0.28)]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Open Gallery Grid (No heavy card box backgrounds) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((proj) => (
              <motion.article
                layout
                key={proj.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col justify-between pb-6 border-b border-white/10 hover:border-amber-400/50 transition-colors"
              >
                <div>
                  <ProjectMedia proj={proj} />

                  <div className="mt-5">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                      {proj.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-1 mb-2 tracking-tight group-hover:text-amber-100 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-stone-400 leading-relaxed line-clamp-2 mb-4">
                      {proj.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs text-amber-200/90 border border-amber-400/20 px-2.5 py-0.5 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {(proj.figma || proj.github) && (
                  <div className="pt-2 flex items-center justify-between">
                    {proj.figma && (
                      <a
                        href={proj.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors"
                      >
                        <FaFigma className="w-4 h-4" />
                        <span>View Figma Design</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                        <span>Source on GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
