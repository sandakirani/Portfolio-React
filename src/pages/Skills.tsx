import { useState, type ComponentType } from "react";
import {
  Database,
  BarChart3,
  Sigma,
  Bot,
  AppWindow,
} from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiPython,
  SiSharp,
  SiC,
  SiPhp,
  SiJavascript,
  SiTypescript,
  SiKotlin,
  SiReact,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiFlask,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiSqlite,
  SiNumpy,
  SiPandas,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiOpencv,
  SiMediapipe,
  SiPostman,
  SiGit,
  SiGithub,
  SiAndroidstudio,
  SiIntellijidea,
  SiGooglecolab,
  SiFigma,
  SiCanva,
  SiBlender,
  SiAdobephotoshop,
  SiAdobeillustrator,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import SectionHeader from "../components/SectionHeader";

type FilterGroup =
  | "all"
  | "languages"
  | "web-mobile"
  | "ai-data"
  | "databases"
  | "design-tools";

interface SkillItem {
  name: string;
  tag: string;
  group: Exclude<FilterGroup, "all">;
  icon: ComponentType<{ className?: string }>;
}

const SKILLS: SkillItem[] = [
  // Languages
  { name: "Python", tag: "Language", group: "languages", icon: SiPython },
  { name: "Java", tag: "Language", group: "languages", icon: FaJava },
  { name: "JavaScript", tag: "Language", group: "languages", icon: SiJavascript },
  { name: "TypeScript", tag: "Language", group: "languages", icon: SiTypescript },
  { name: "C#", tag: "Language", group: "languages", icon: SiSharp },
  { name: "C", tag: "Language", group: "languages", icon: SiC },
  { name: "Kotlin", tag: "Language", group: "languages", icon: SiKotlin },
  { name: "PHP", tag: "Language", group: "languages", icon: SiPhp },

  // Web & Mobile
  { name: "React.js", tag: "Frontend", group: "web-mobile", icon: SiReact },
  { name: "Tailwind CSS", tag: "Frontend", group: "web-mobile", icon: SiTailwindcss },
  { name: "HTML", tag: "Frontend", group: "web-mobile", icon: SiHtml5 },
  { name: "CSS", tag: "Frontend", group: "web-mobile", icon: SiCss3 },
  { name: "Spring Boot", tag: "Backend", group: "web-mobile", icon: SiSpringboot },
  { name: "Node.js", tag: "Backend", group: "web-mobile", icon: SiNodedotjs },
  { name: "Express.js", tag: "Backend", group: "web-mobile", icon: SiExpress },
  { name: "Flask", tag: "Backend", group: "web-mobile", icon: SiFlask },
  { name: "React Native", tag: "Mobile", group: "web-mobile", icon: SiReact },

  // AI, ML & Data
  { name: "TensorFlow", tag: "Machine Learning", group: "ai-data", icon: SiTensorflow },
  { name: "Keras", tag: "Machine Learning", group: "ai-data", icon: SiKeras },
  { name: "scikit-learn", tag: "Machine Learning", group: "ai-data", icon: SiScikitlearn },
  { name: "OpenCV", tag: "Computer Vision", group: "ai-data", icon: SiOpencv },
  { name: "MediaPipe", tag: "Computer Vision", group: "ai-data", icon: SiMediapipe },
  { name: "NumPy", tag: "Data Science", group: "ai-data", icon: SiNumpy },
  { name: "pandas", tag: "Data Science", group: "ai-data", icon: SiPandas },
  { name: "Matplotlib", tag: "Visualisation", group: "ai-data", icon: BarChart3 },
  { name: "MATLAB", tag: "Numerical Computing", group: "ai-data", icon: Sigma },

  // Databases
  { name: "MySQL", tag: "Database", group: "databases", icon: SiMysql },
  { name: "PostgreSQL", tag: "Database", group: "databases", icon: SiPostgresql },
  { name: "MongoDB", tag: "Database", group: "databases", icon: SiMongodb },
  { name: "SQLite", tag: "Database", group: "databases", icon: SiSqlite },
  { name: "Microsoft SQL Server", tag: "Database", group: "databases", icon: Database },

  // Design & Tools
  { name: "Figma", tag: "UI / UX Design", group: "design-tools", icon: SiFigma },
  { name: "Blender", tag: "3D Design", group: "design-tools", icon: SiBlender },
  { name: "Canva", tag: "Design", group: "design-tools", icon: SiCanva },
  { name: "Photoshop (basic)", tag: "Design", group: "design-tools", icon: SiAdobephotoshop },
  { name: "Adobe Illustrator (basic)", tag: "Design", group: "design-tools", icon: SiAdobeillustrator },
  { name: "Git", tag: "Version Control", group: "design-tools", icon: SiGit },
  { name: "GitHub", tag: "Collaboration", group: "design-tools", icon: SiGithub },
  { name: "Postman", tag: "API Testing", group: "design-tools", icon: SiPostman },
  { name: "PyAutoGUI", tag: "Automation", group: "design-tools", icon: Bot },
  { name: "Visual Studio Code", tag: "IDE", group: "design-tools", icon: VscVscode },
  { name: "Visual Studio", tag: "IDE", group: "design-tools", icon: AppWindow },
  { name: "IntelliJ IDEA", tag: "IDE", group: "design-tools", icon: SiIntellijidea },
  { name: "Android Studio", tag: "IDE", group: "design-tools", icon: SiAndroidstudio },
  { name: "Google Colab", tag: "Notebooks", group: "design-tools", icon: SiGooglecolab },
];

const FILTERS: { key: FilterGroup; label: string }[] = [
  { key: "all", label: "All" },
  { key: "languages", label: "Languages" },
  { key: "web-mobile", label: "Web & Mobile" },
  { key: "ai-data", label: "AI & Data" },
  { key: "databases", label: "Databases" },
  { key: "design-tools", label: "Design & Tools" },
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>("all");

  const visibleSkills =
    activeGroup === "all"
      ? SKILLS
      : SKILLS.filter((item) => item.group === activeGroup);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &amp; Technologies"
          subtitle="Core languages, frameworks, AI/ML libraries, databases, and design tools I build with."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((tab) => {
            const isActive = activeGroup === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveGroup(tab.key)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "bg-amber-300 text-stone-950"
                    : "text-stone-300 border border-white/15 hover:border-amber-300/50 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Compact wrapped chips on mobile (< sm) to avoid tall 2-col lists; 3/4-col editorial grid on sm+ */}
        <div className="flex flex-wrap gap-2.5 sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:gap-x-8 sm:gap-y-5">
          {visibleSkills.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="group inline-flex sm:flex items-center gap-2 sm:gap-3.5 px-3 py-1.5 sm:px-0 sm:py-0 sm:pb-4 rounded-full sm:rounded-none border border-white/15 sm:border-0 sm:border-b sm:border-white/10 hover:border-amber-400/60 transition-colors"
              >
                <div className="sm:w-9 sm:h-9 sm:rounded-full sm:border sm:border-white/10 sm:group-hover:border-amber-300/50 flex items-center justify-center text-amber-300 shrink-0 transition-colors">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm md:text-[15px] font-semibold text-white sm:truncate">
                    {item.name}
                  </p>
                  <p className="hidden sm:block text-xs text-stone-400 truncate">
                    {item.tag}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
