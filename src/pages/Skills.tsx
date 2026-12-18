import { useRef, Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { ExternalLink } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import "./Skills.css";

interface SkillItem {
  name: string;
  path: string;
  position: [number, number, number];
  url: string;
}

type CategoryKey = "frontend" | "backend" | "database" | "tools" | "version";

const SKILL_CATEGORIES: Record<
  CategoryKey,
  { label: string; items: SkillItem[] }
> = {
  frontend: {
    label: "Frontend",
    items: [
      {
        name: "React",
        path: "/model/react-draco.glb",
        position: [-10, 0, 0],
        url: "https://react.dev/",
      },
      {
        name: "HTML5",
        path: "/model/html-draco.glb",
        position: [-6, 0, 0],
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      },
      {
        name: "CSS3",
        path: "/model/css-draco.glb",
        position: [-2, 0, 0],
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
      {
        name: "JavaScript",
        path: "/model/js-draco.glb",
        position: [2, 0, 0],
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "Tailwind CSS",
        path: "/model/tailwind-draco.glb",
        position: [6, 0, 0],
        url: "https://tailwindcss.com/",
      },
      {
        name: "Expo",
        path: "/model/expo-draco.glb",
        position: [10, 0, 0],
        url: "https://expo.dev/",
      },
    ],
  },
  backend: {
    label: "Backend",
    items: [
      {
        name: "C# / .NET",
        path: "/model/csharp-draco.glb",
        position: [-6, 0, 0],
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
      },
      {
        name: "PHP",
        path: "/model/php-draco.glb",
        position: [-2, 0, 0],
        url: "https://www.php.net/",
      },
      {
        name: "Kotlin",
        path: "/model/kotlin-draco.glb",
        position: [2, 0, 0],
        url: "https://kotlinlang.org/",
      },
      {
        name: "Python",
        path: "/model/python-draco.glb",
        position: [6, 0, 0],
        url: "https://www.python.org/",
      },
    ],
  },
  database: {
    label: "Databases",
    items: [
      {
        name: "MongoDB",
        path: "/model/mongodb-draco.glb",
        position: [-2.5, 0, 0],
        url: "https://www.mongodb.com/",
      },
      {
        name: "SQLite",
        path: "/model/sQlite-draco.glb",
        position: [2.5, 0, 0],
        url: "https://www.sqlite.org/",
      },
    ],
  },
  tools: {
    label: "Tools & Design",
    items: [
      {
        name: "Android Studio",
        path: "/model/android-draco.glb",
        position: [-10, 2, 0],
        url: "https://developer.android.com/studio",
      },
      {
        name: "VS Code",
        path: "/model/vscode-draco.glb",
        position: [-6, 2, 0],
        url: "https://code.visualstudio.com/",
      },
      {
        name: "Visual Studio",
        path: "/model/vs-draco.glb",
        position: [-2, 2, 0],
        url: "https://visualstudio.microsoft.com/",
      },
      {
        name: "Postman",
        path: "/model/postman-draco.glb",
        position: [2, 2, 0],
        url: "https://www.postman.com/",
      },
      {
        name: "MATLAB",
        path: "/model/matlab-draco.glb",
        position: [6, 2, 0],
        url: "https://www.mathworks.com/products/matlab.html",
      },
      {
        name: "Blender",
        path: "/model/blender-draco.glb",
        position: [10, 2, 0],
        url: "https://www.blender.org/",
      },
      {
        name: "Figma",
        path: "/model/figma-draco.glb",
        position: [-6, -2.5, 0],
        url: "https://www.figma.com/",
      },
      {
        name: "Canva",
        path: "/model/canva-draco.glb",
        position: [-2, -2.5, 0],
        url: "https://www.canva.com/",
      },
      {
        name: "Photoshop",
        path: "/model/ps-draco.glb",
        position: [2, -2.5, 0],
        url: "https://www.adobe.com/products/photoshop.html",
      },
      {
        name: "Unity",
        path: "/model/unity.glb",
        position: [6, -2.5, 0],
        url: "https://unity.com/",
      },
    ],
  },
  version: {
    label: "Version Control",
    items: [
      {
        name: "Git & GitHub",
        path: "/model/git-draco.glb",
        position: [0, 0, 0],
        url: "https://github.com",
      },
    ],
  },
};

function Model({
  path,
  position,
  url,
  isHovered,
  onHoverChange,
}: {
  path: string;
  position: [number, number, number];
  url: string;
  isHovered: boolean;
  onHoverChange: (hovered: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(path);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    box.getCenter(center);
    scene.position.sub(center);
  }, [scene]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += isHovered ? 0.025 : 0.01;
      const targetScale = isHovered ? 1.18 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.12
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHoverChange(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
        onHoverChange(false);
      }}
    >
      <primitive object={scene} />
    </group>
  );
}

export default function Skills() {
  const [category, setCategory] = useState<CategoryKey>("frontend");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const currentCategory = SKILL_CATEGORIES[category];

  useEffect(() => {
    return () => {
      document.body.style.cursor = "default";
    };
  }, [category]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &amp; Interactive 3D Toolkit"
          subtitle="Select a discipline below to inspect the technologies I work with—click any 3D badge or tag to view documentation."
        />

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-8"
          data-aos="fade-up"
        >
          {(Object.keys(SKILL_CATEGORIES) as CategoryKey[]).map((key) => {
            const isActive = category === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setHoveredSkill(null);
                  setCategory(key);
                }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-amber-300 to-yellow-400 text-stone-950 shadow-[0_0_20px_rgba(251,191,36,0.3)]"
                    : "bg-white/[0.04] text-stone-300 border border-white/10 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {SKILL_CATEGORIES[key].label}
              </button>
            );
          })}
        </div>

        {/* 3D Canvas Showcase Card */}
        <div
          className="relative rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
          data-aos="fade-up"
        >
          {/* Subtle top header inside card */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-stone-300">
                {currentCategory.label} —{" "}
                <span className="text-amber-300">
                  {hoveredSkill ?? `${currentCategory.items.length} Technologies`}
                </span>
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-stone-500 hidden sm:inline">
              Interactive 3D View
            </span>
          </div>

          <div className="skill-box">
            <Canvas camera={{ position: [0, 0.5, 68], fov: 11 }}>
              <ambientLight intensity={1.7} />
              <directionalLight position={[4, 10, 6]} intensity={1.2} />
              <directionalLight position={[-4, -6, 4]} intensity={0.4} />
              <Suspense fallback={null}>
                {currentCategory.items.map((item) => (
                  <Model
                    key={`${category}-${item.name}`}
                    path={item.path}
                    position={item.position}
                    url={item.url}
                    isHovered={hoveredSkill === item.name}
                    onHoverChange={(hovered) =>
                      setHoveredSkill(hovered ? item.name : null)
                    }
                  />
                ))}
              </Suspense>
            </Canvas>
          </div>

          {/* Clickable Technology Legend Pills */}
          <div className="px-5 sm:px-8 py-5 border-t border-white/5 bg-white/[0.02] flex flex-wrap justify-center gap-2.5">
            {currentCategory.items.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredSkill(item.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  hoveredSkill === item.name
                    ? "bg-amber-400/20 text-amber-200 border-amber-300/50 scale-105"
                    : "bg-white/[0.04] text-stone-300 border-white/10 hover:border-amber-300/40 hover:text-white"
                }`}
              >
                <span>{item.name}</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
