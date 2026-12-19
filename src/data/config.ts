const config = {
  title: "Zaid Habib | Computer Science Undergraduate",
  description: {
    long: "Zaid Habib is a Computer Science undergraduate at Muhammad Ali Jinnah University, Karachi, with an interest in web development using HTML, CSS and JavaScript.",
    short:
      "Zaid Habib - Computer Science undergraduate and aspiring web developer.",
  },
  keywords: [
    "Zaid Habib",
    "portfolio",
    "Computer Science undergraduate",
    "Muhammad Ali Jinnah University",
    "web development",
    "HTML",
    "CSS",
    "JavaScript",
  ],
  author: "Zaid Habib",
  email: "zaid.habib@example.com",
  site: "https://zaidhabib.vercel.app",

  // for github stars button
  githubUsername: "zaidhabib",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "#",
    linkedin: "https://www.linkedin.com/",
    instagram: "#",
    facebook: "#",
    github: "https://github.com/",
  },
};
export { config };
