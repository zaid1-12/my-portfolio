import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { FaCss3, FaHtml5, FaJs } from "react-icons/fa6";
import { publicAsset } from "@/lib/public-asset";

const ProjectsLinks = ({ live }: { live?: string }) => {
  if (!live) return null;

  return (
    <div className="flex items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  html: {
    title: "HTML",
    bg: "black",
    fg: "white",
    icon: <FaHtml5 />,
  },
  css: {
    title: "CSS",
    bg: "black",
    fg: "white",
    icon: <FaCss3 />,
  },
  javascript: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <FaJs />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    id: "portfolio",
    category: "Basic Practice Project",
    title: "Personal Portfolio Website",
    src: publicAsset("/assets/projects-screenshots/su-tedarik/su1.png"),
    screenshots: ["su1.png", "su2.png", "su3.png"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.javascript],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Personal Portfolio
          </TypographyP>
          <TypographyP className="font-mono">
            A responsive personal website made to introduce a student profile,
            skills and sample projects. This is a university-style practice
            project.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
          <p className="font-mono mb-2">
            Responsive navigation, an about section, project cards and a
            simple contact form.
          </p>
        </div>
      );
    },
  },
  {
    id: "student-management",
    category: "University Project",
    title: "Student Management System",
    src: publicAsset("/assets/projects-screenshots/lohusa-platform/lohusa1.png"),
    screenshots: ["lohusa1.png", "lohusa2.png", "lohusa3.png"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.javascript],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Student Records Practice App
          </TypographyP>
          <TypographyP className="font-mono">
            A basic fictional student management interface for a university
            project. It demonstrates simple data entry and record organization.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
          <p className="font-mono mb-2">
            Student form, record table, search field and basic edit/delete
            interactions using JavaScript.
          </p>
        </div>
      );
    },
  },
  {
    id: "calculator",
    category: "Beginner JavaScript Project",
    title: "Calculator App",
    src: publicAsset("/assets/projects-screenshots/mern-chat/mern1.png"),
    screenshots: ["mern1.png", "mern2.png", "mern3.png"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.javascript],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Simple Calculator
          </TypographyP>
          <TypographyP className="font-mono">
            A beginner-friendly calculator built to practice JavaScript
            functions, event handling and basic UI styling.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Operations</TypographyH3>
          <p className="font-mono mb-2">
            Addition, subtraction, multiplication and division in a clean,
            responsive interface.
          </p>
        </div>
      );
    },
  },
  {
    id: "todo",
    category: "Beginner JavaScript Project",
    title: "To-Do List",
    src: publicAsset("/assets/projects-screenshots/webrtc-pro/webrtc1.png"),
    screenshots: ["webrtc1.png", "webrtc2.png"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.javascript],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Daily Task Manager
          </TypographyP>
          <TypographyP className="font-mono">
            A simple to-do list for organizing daily tasks. Built as a
            beginner practice project using HTML, CSS and JavaScript.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
          <p className="font-mono mb-2">
            Add tasks, mark tasks as complete and delete completed or unwanted
            items.
          </p>
        </div>
      );
    },
  },
];

export default projects;
