"use client";
import React, { useEffect, useState } from "react";
import {
  FaCss3,
  FaDocker,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaHtml5,
  FaLinkedin,
  FaLinux,
  FaReact,
} from "react-icons/fa6";
import {
  RiJavascriptFill,
} from "react-icons/ri";
import {
  SiCplusplus,
  SiPython,
  SiVercel,
} from "react-icons/si";

// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

const CONTACT_LINKS = [
  {
    name: "Email",
    content: "zaid.habib@example.com",
    href: "mailto:zaid.habib@example.com",
    icon: <FaEnvelope height={"50px"} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    content: "LinkedIn Profile",
    icon: <FaLinkedin height={"50px"} />,
  },
  {
    name: "GitHub",
    href: "https://github.com/",
    content: "GitHub Profile",
    icon: <FaGithub height={"50px"} />,
  },
];

const TOOLS = [
  { name: "HTML", content: "Web page structure", icon: <FaHtml5 size={"50px"} color="#e34c26" />, color: "#e34c26" },
  { name: "CSS", content: "Responsive visual design", icon: <FaCss3 size={"50px"} color="#563d7c" />, color: "#563d7c" },
  { name: "JavaScript", content: "Interactive web development", icon: <RiJavascriptFill size={"50px"} color="#f0db4f" />, color: "#f0db4f" },
  { name: "Linux", content: "Open-source operating system", icon: <FaLinux size={"50px"} color="#fff" />, color: "#000000" },
  { name: "C++", content: "Systems and application programming", icon: <SiCplusplus size={"50px"} color="#00599c" />, color: "#00599c" },
  { name: "Python", content: "General-purpose programming", icon: <SiPython size={"50px"} color="#3776ab" />, color: "#3776ab" },
  { name: "GitHub", content: "Code hosting and collaboration", icon: <FaGithub size={"50px"} color="#fff" />, color: "#000000" },
  { name: "Git", content: "Version control system", icon: <FaGit size={"50px"} color="#f05032" />, color: "#f05032" },
  { name: "React", content: "Component-based user interfaces", icon: <FaReact size={"50px"} color="#61dafb" />, color: "#61dafb" },
  { name: "Vercel", content: "Frontend deployment platform", icon: <SiVercel size={"50px"} color="#fff" />, color: "#000000" },
  { name: "Docker", content: "Application containerization", icon: <FaDocker size={"50px"} color="#2496ed" />, color: "#2496ed" },
];

function Page() {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  useEffect(() => {
    setToolsLoaded(true);
  }, []);
  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[200px] text-zinc-300 pt-20 pb-20">
      <div className="flex flex-col lg:flex-row gap-5">
        <aside className="w-full md:basis-1/4">
          <div
            className="p-4 md:p-8 lg:p-10 rounded-2xl border-[.5px] border-zinc-600"
            style={{
              backdropFilter: "blur(2px)",
            }}
          >
            <div className="flex flex-row lg:flex-col items-center">
              <div className="flex justify-center items-center lg:w-full lg:aspect-square bg-zinc-800 rounded-xl lg:mb-5">
                <div
                  className="rounded-full w-[100px] md:w-[150px] lg:w-[200px] aspect-square bg-zinc-800 flex items-center justify-center text-5xl md:text-6xl lg:text-7xl font-bold text-white"
                  aria-label="Zaid Habib"
                >
                  ZH
                </div>
              </div>
              <div className="flex flex-col gap-3 lg:items-center ml-10 md:ml-20 lg:ml-0">
                <p className="text-center text-xl">Zaid Habib</p>
                <div className="text-xs bg-zinc-700 w-fit px-3 py-1 rounded-full">
                  Computer Science Undergraduate
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <hr className="my-10 border-zinc-600" />
              <ul className="flex flex-col gap-3">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="flex items-center px-3 gap-3 w-full h-12 border-zinc-700 bg-zinc-800 hover:border-zinc-600 border-[.5px] rounded-md "
                      href={link.href}
                    >
                      <div className="w-8">{link.icon}</div>
                      <div className="flex flex-col">
                        <div className="text-sm">{link.name}</div>
                        <div className="text-xs text-zinc-500">
                          {link.content}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
        <main className="basis-3/4 w-full lg:w-[500px]">
          <div
            className="p-10 border-[.5px] rounded-md border-zinc-600"
            style={{ backdropFilter: "blur(2px)" }}
          >
            <h1 className="text-3xl mb-10 lg:md-20">About Me</h1>
            <p className="mb-10 text-roboto">
              Hi, I am Zaid Habib. I am a Computer Science undergraduate student
              at Muhammad Ali Jinnah University in Karachi. I am interested in
              web development and enjoy creating simple, useful interfaces.
            </p>
            <p className="mb-10">
              I am currently building my foundation in HTML, CSS and JavaScript.
              I enjoy turning basic ideas into responsive pages and practice
              projects for my university work and personal learning.
            </p>
            <h1 className="text-3xl mb-10 lg:md-20">My Technologies</h1>
            <div className="mb-5">
              {!toolsLoaded ? (
                <p className="h-[100px]"></p>
              ) : (
                <Splide
                  options={{
                    type: "loop",
                    interval: 2000,
                    autoplay: true,
                    pagination: false,
                    speed: 2000,
                    perPage: 5,
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                  }}
                  aria-label="Technology Icons"
                >
                  {TOOLS.reverse().map((tool) => (
                    <SplideSlide key={tool.name}>
                      <div
                        key={tool.name}
                        className="w-fit p-2 flex justify-center items-center drop-shadow-lg"
                      >
                        {tool.icon}
                      </div>
                    </SplideSlide>
                  ))}
                </Splide>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Page;
