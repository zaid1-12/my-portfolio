import { Link } from "@/types";
import { publicAsset } from "@/lib/public-asset";

const links: Link[] = [
  {
    title: 'Home',
    href: '/',
    thumbnail: publicAsset('/assets/nav-link-previews/landing.png')
  },
  {
    title: 'About',
    href: '/about',
    thumbnail: publicAsset('/assets/nav-link-previews/about.png')
  },
  {
    title: 'Skills',
    href: '/#skills',
    thumbnail: publicAsset('/assets/nav-link-previews/skills.png')
  },
  {
    title: 'Projects',
    href: '/#projects',
    thumbnail: publicAsset('/assets/nav-link-previews/projects.png')
  },
  // {
  //   title: 'Skills',
  //   href: '/skills',
  //   thumbnail: publicAsset('/assets/nav-link-previews/skills.png')
  // },
  // {
  //   title: 'Testimonials',
  //   href: '/testimonials',
  //   thumbnail: publicAsset('/assets/nav-link-previews/testimonials.png')
  // },
  {
    title: 'Blogs',
    href: '/blogs',
    thumbnail: publicAsset('/assets/nav-link-previews/blog.png'),
  },
  {
    title: 'Contact',
    href: '/#contact',
    thumbnail: publicAsset('/assets/nav-link-previews/contact.png')
  }
];

export { links };
