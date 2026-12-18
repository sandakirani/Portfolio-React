import type { ComponentType } from "react";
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

interface SkillItem {
  name: string;
  icon: ComponentType<{ className?: string }>;
}

const SKILLS: SkillItem[] = [
  { name: "Java", icon: FaJava },
  { name: "Python", icon: SiPython },
  { name: "C#", icon: SiSharp },
  { name: "C", icon: SiC },
  { name: "PHP", icon: SiPhp },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Kotlin", icon: SiKotlin },
  { name: "React.js", icon: SiReact },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss3 },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "Flask", icon: SiFlask },
  { name: "React Native", icon: SiReact },
  { name: "MySQL", icon: SiMysql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "SQLite", icon: SiSqlite },
  { name: "Microsoft SQL Server", icon: Database },
  { name: "NumPy", icon: SiNumpy },
  { name: "pandas", icon: SiPandas },
  { name: "Matplotlib", icon: BarChart3 },
  { name: "MATLAB", icon: Sigma },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "Keras", icon: SiKeras },
  { name: "scikit-learn", icon: SiScikitlearn },
  { name: "OpenCV", icon: SiOpencv },
  { name: "MediaPipe", icon: SiMediapipe },
  { name: "Postman", icon: SiPostman },
  { name: "PyAutoGUI", icon: Bot },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Android Studio", icon: SiAndroidstudio },
  { name: "Visual Studio", icon: AppWindow },
  { name: "Visual Studio Code", icon: VscVscode },
  { name: "IntelliJ IDEA", icon: SiIntellijidea },
  { name: "Google Colab", icon: SiGooglecolab },
  { name: "Figma", icon: SiFigma },
  { name: "Canva", icon: SiCanva },
  { name: "Blender", icon: SiBlender },
  { name: "Photoshop (basic)", icon: SiAdobephotoshop },
  { name: "Adobe Illustrator (basic)", icon: SiAdobeillustrator },
];

const rowOne = SKILLS.slice(0, 23);
const rowTwo = SKILLS.slice(23);

function SkillPill({ item }: { item: SkillItem }) {
  const Icon = item.icon;
  return (
    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/15 hover:border-amber-300/60 text-white transition-colors duration-200 whitespace-nowrap select-none">
      <Icon className="w-5 h-5 text-amber-300 shrink-0" />
      <span className="text-sm sm:text-base font-medium tracking-wide">
        {item.name}
      </span>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &amp; Technologies"
          subtitle="Tools, languages, and frameworks I use to design and engineer intelligent software."
        />

        {/* Continuous Horizontal Auto-Scrolling Skill Rows (Pause on hover) */}
        <div className="marquee-wrapper marquee-mask overflow-hidden py-4 space-y-5">
          <div className="flex w-max animate-marquee gap-4 sm:gap-5">
            {[...rowOne, ...rowOne].map((item, idx) => (
              <SkillPill key={`r1-${item.name}-${idx}`} item={item} />
            ))}
          </div>

          <div className="flex w-max animate-marquee-reverse gap-4 sm:gap-5">
            {[...rowTwo, ...rowTwo].map((item, idx) => (
              <SkillPill key={`r2-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
