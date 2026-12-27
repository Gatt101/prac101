import {
  SiClaude,
  SiDocker,
  SiExpo,
  SiFastapi,
  SiGithubactions,
  SiGooglecloud,
  SiGooglegemini,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { BrandIcon } from "@/components/ui/brand-icon";
import { MarqueeGroup, MarqueeRow } from "@/components/ui/marquee";
import type { Icon } from "@/lib/site";
import { SectionHeading } from "./section-heading";

type Tool = { name: string; icon: Icon; color?: string };

const agentTools: Tool[] = [
  { name: "LangGraph", icon: "/icons/langgraph.svg" },
  { name: "MCP", icon: "/icons/modelcontextprotocol.svg" },
  { name: "Claude", icon: SiClaude, color: "#D97757" },
  { name: "OpenAI", icon: SiOpenai },
  { name: "Gemini", icon: SiGooglegemini, color: "#8E75B2" },
  { name: "LangChain", icon: SiLangchain },
  { name: "Qdrant", icon: "/icons/qdrant.svg" },
  { name: "FastAPI", icon: SiFastapi, color: "#14B8A6" },
  { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
  { name: "YOLO", icon: "/icons/ultralytics.svg" },
  { name: "OpenCV", icon: SiOpencv, color: "#8F7BFF" },
];

const productionTools: Tool[] = [
  { name: "Python", icon: SiPython, color: "#5B9BD5" },
  { name: "TypeScript", icon: SiTypescript, color: "#4C94E0" },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Expo", icon: SiExpo },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Java", icon: "/icons/java.svg" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#7A9BFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Redis", icon: SiRedis, color: "#FF4438" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
  { name: "Vercel", icon: SiVercel },
];

function ToolChip({ name, icon, color }: Tool) {
  return (
    <li className="mr-3 flex h-15 items-center gap-3 rounded-[14px] border border-line bg-linear-to-b from-[#19191c] to-[#131315] pr-6 pl-5 font-medium tracking-[-.01em] whitespace-nowrap md:mr-4 md:h-18 md:rounded-2xl md:text-lg">
      <BrandIcon icon={icon} color={color} className="size-[22px] shrink-0 md:size-[26px]" />
      {name}
    </li>
  );
}

export default function TechStackSection() {
  return (
    <section id="tools" className="scroll-mt-0 overflow-hidden border-y border-line bg-[#0c0c0e] py-24 md:-scroll-mt-4 md:py-36">
      <MarqueeGroup
        heading={
          <SectionHeading title="Tools I use to ship">
            Agents and models on the first row. Everything that gets them into production on the second.
          </SectionHeading>
        }
      >
        <MarqueeRow>
          {agentTools.map((tool) => (
            <ToolChip key={tool.name} {...tool} />
          ))}
        </MarqueeRow>
        <MarqueeRow reverse>
          {productionTools.map((tool) => (
            <ToolChip key={tool.name} {...tool} />
          ))}
        </MarqueeRow>
      </MarqueeGroup>
    </section>
  );
}
