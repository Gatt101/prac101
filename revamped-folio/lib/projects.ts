import type { StaticImageData } from "next/image";
import { GITHUB } from "./site";
import briefly from "@/public/images/projects/briefly.webp";
import estore from "@/public/images/assets/image2.png";
import blog from "@/public/images/assets/image3.png";
import malware from "@/public/images/assets/image4.png";
import sentiment from "@/public/images/assets/image5.png";
import mtoolkit from "@/public/images/assets/image6.png";
import tree from "@/public/images/assets/image8.png";
import summarizer from "@/public/images/assets/image9.png";
import nextcv from "@/public/images/assets/image10.png";
import fracture from "@/public/images/assets/image.png";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  code: string;
  visit?: string;
  image: StaticImageData;
};

/** Current work. The first three are on the home page and /projects; OpenMeet is only on /projects. */
export const opendual = {
  title: "OpenDual",
  description:
    "A personal AI agent you host yourself. It uses tools, remembers what matters to you and keeps track of what you promised.",
  tags: ["TypeScript", "Electron", "React Native", "MCP", "SQLite"],
  code: `${GITHUB}/OpenDual`,
  visit: "https://opendual.app",
  visitLabel: "Visit OpenDual",
};

export const orthoassist = {
  title: "OrthoAssist",
  description:
    "Reads hand and leg X-rays, marks likely fractures and drafts a report for a clinician to review. Built with a small team.",
  tags: ["LangGraph", "YOLO", "FastAPI", "Next.js", "MongoDB"],
  code: `${GITHUB}/Orthoassist`,
  visit: "https://www.orthoassist.org/",
  visitLabel: "Visit OrthoAssist",
};

export const approvalTestkit = {
  title: "Agent Approval Testkit",
  description: "Tests that an agent runs exactly what a human approved. Seven checks, ready for CI.",
  tags: ["Python", "pytest", "GitHub Actions"],
  code: `${GITHUB}/Agent-Approval-Testkit`,
};

export const openmeet = {
  title: "OpenMeet",
  description:
    "A self-hosted assistant that joins Google Meet and Zoom and answers out loud. Built by Chirag Patil. OpenDual uses it to join calls.",
  tags: ["FastAPI", "Next.js", "PostgreSQL", "MCP"],
  code: "https://github.com/Chirag363/OpenMeet",
};

/** Earlier work, shown on /projects. */
export const archive: Project[] = [
  {
    title: "Briefly",
    description: "Turns arXiv papers into short summaries and stories.",
    tags: ["Next.js", "TypeScript", "LLM API"],
    code: `${GITHUB}/Briefly`,
    visit: "https://prac101-wtdw.vercel.app",
    image: briefly,
  },
  {
    title: "NextCV Coach",
    description: "Reviews your CV, suggests edits and exports a PDF.",
    tags: ["Next.js", "Inngest", "MongoDB"],
    code: `${GITHUB}/Resume-Coach`,
    visit: "https://resume-coach-nine.vercel.app/",
    image: nextcv,
  },
  {
    title: "Bone Fracture Detection",
    description: "Finds fractures on X-rays with YOLO. The first version of OrthoAssist.",
    tags: ["Flask", "React", "YOLO"],
    code: `${GITHUB}/Bone_Fracture_Detection`,
    visit: "https://orthopedic-agent.vercel.app",
    image: fracture,
  },
  {
    title: "Tree Enumeration",
    description: "Counts trees in aerial photos and draws a box around each one.",
    tags: ["YOLOv11", "Flask", "React"],
    code: `${GITHUB}/Tree_Enumeration`,
    image: tree,
  },
  {
    title: "Multilingual Sentiment",
    description: "Tells whether text is positive, negative or neutral, in many languages.",
    tags: ["Flask", "Angular", "Transformers"],
    code: `${GITHUB}/Sentimental_Analysis`,
    image: sentiment,
  },
  {
    title: "AI Text Summarizer",
    description: "Paste a long text and get a short one back.",
    tags: ["Flask", "Angular", "Transformers"],
    code: `${GITHUB}/AI-Text-Summarizer`,
    image: summarizer,
  },
  {
    title: "E-Store",
    description: "A shop with a catalog, cart, orders and admin controls.",
    tags: ["Angular", "Spring Boot", "MongoDB"],
    code: `${GITHUB}/E-Commerce`,
    visit: "https://e-commerce-alpha-five-96.vercel.app",
    image: estore,
  },
  {
    title: "Blog Platform",
    description: "Posts, sign-in and editing, built to learn Spring Boot.",
    tags: ["Angular", "Spring Boot", "MongoDB"],
    code: `${GITHUB}/BlogApp_Frontend`,
    visit: "https://blog-app-frontend-flame.vercel.app",
    image: blog,
  },
  {
    title: "Malware Detection Simulation",
    description: "A learning demo of a scanner, with AES file encryption.",
    tags: ["Flask", "Angular"],
    code: `${GITHUB}/CSS`,
    visit: "https://css-psi-sand.vercel.app",
    image: malware,
  },
  {
    title: "M-toolKit",
    description: "A desktop calculator, unit converter and formula sheet for students.",
    tags: ["Java", "Swing"],
    code: `${GITHUB}/Swing_pro`,
    image: mtoolkit,
  },
];
