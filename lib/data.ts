import routeCompanyImg from "@/public/routeCompany.jpg";
import leanNodeCompanyImg from "@/public/leanNodeCompany.jpg";
import dynoCompanyImg from "@/public/dynoCompany.jpg";
import pharaohCompanyImg from "@/public/pharaohsoft.jpeg";
import hectarCompanyImg from "@/public/hectar.png";
import ecommerceProjectImg from "@/public/ecommerce-app.webp";
import mernChatProjectImg from "@/public/mern-chat.png";
import gameOverProjectImg from "@/public/game-over.webp";
import ideanestProjectImg from "@/public/ideanest.png";
import type { StaticImageData } from "next/image";

export const siteUrl = "https://eslammohamed.vercel.app";

export const contact = {
  email: "eslam.mohamed.swe@gmail.com",
  cv: "https://drive.google.com/file/d/1qH7jetVBm5kvQhnhG3SFsyMNQWhEaJDU/view?usp=drive_link",
  linkedin: "https://www.linkedin.com/in/eslam-mohamed-hamed/",
  github: "https://github.com/Eslam-Mohamed78",
  leetcode: "https://leetcode.com/em7506386/",
} as const;

export const links = [
  { name: "About", hash: "#about" },
  { name: "Experience", hash: "#experience" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Contact", hash: "#contact" },
] as const;

export const education = {
  degree: "Bachelor of Computer Engineering",
  school: "Faculty of Engineering, Tanta University",
  date: "2020 to 2024",
  project:
    "Graduation project: Eduvation, a full-stack e-learning platform with live sessions and real-time chat.",
} as const;

export const experiencesData = [
  {
    company: "HectarApp",
    logo: hectarCompanyImg,
    url: "https://www.linkedin.com/company/hectarapp/about/",
    role: "Backend engineer",
    place: "Riyadh, remote",
    date: "Jan 2025 to Dec 2026",
    work: ["Built the accounting microservice.", "Integrated ZATCA e-invoicing.", "Kept accounting in sync with the existing Express services using REST APIs and Bull queues on Redis.", "Documented the architecture and API contracts."],
    stack: ["NestJS", "TypeScript", "MongoDB", "Redis", "AWS", "Bull"],
  },
  {
    company: "Pharaoh Soft",
    logo: pharaohCompanyImg,
    url: "https://www.linkedin.com/company/pharaoh-soft-ltd/posts/?feedView=all",
    role: "Backend engineer, part-time",
    place: "Cairo, remote",
    date: "Jan 2025 to Feb 2025",
    work: ["Integrated the Paymob payment gateway.", "Refactored legacy code in Eventorize.", "Optimized MongoDB queries and Redis caching."],
    stack: ["NestJS", "TypeScript", "MongoDB", "Redis", "Paymob"],
  },
  {
    company: "DYNO Tech",
    logo: dynoCompanyImg,
    url: "https://www.linkedin.com/company/dynootech/posts/?feedView=all",
    role: "Backend engineer",
    place: "Remote",
    date: "Jul 2024 to Jan 2025",
    work: ["Built the live tracking server.", "Set up CI/CD.", "Designed a role-based admin dashboard.", "Helped ship the Voltrack rider app to Google Play."],
    stack: ["NestJS", "Socket.IO", "MongoDB", "Firebase", "Docker"],
  },
  {
    company: "Lean Node Venture Studio",
    logo: leanNodeCompanyImg,
    url: "https://www.linkedin.com/company/leannode/posts/?feedView=all",
    role: "Frontend engineer",
    place: "Riyadh, remote",
    date: "Feb 2024 to Jun 2024",
    work: ["Built Next.js components and document-management screens for the KYP platform.", "Worked on a dashboard for a Saudi hackathon project."],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Ant Design"],
  },
  {
    company: "Route",
    logo: routeCompanyImg,
    url: "https://www.linkedin.com/company/routeacademy/",
    role: "Intern, frontend then backend",
    place: "Cairo, remote",
    date: "Dec 2022 to Sep 2023",
    work: ["Started on frontend work.", "Moved to backend work with Node.js and MongoDB."],
    stack: ["JavaScript", "React", "Node.js", "Express", "MongoDB"],
  },
] as const;

export type ProjectData = {
  title: string;
  context: string;
  description: string;
  stack: readonly string[];
  links: readonly {
    kind: "code" | "demo" | "video" | "site" | "doc";
    label: string;
    url: string;
  }[];
} & (
  | { diagram: "accounting" | "zatca" | "tracking"; image?: never; alt?: never }
  | { diagram?: never; image: StaticImageData; alt: string }
);

const ZATCA_GUIDELINE =
  "https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf";

const github = (repo: string) => `${contact.github}/${repo}`;
const video = (path: string) =>
  `https://res.cloudinary.com/dayeympjm/video/upload/${path}.mp4`;

export const projectsData: readonly ProjectData[] = [
  {
    title: "Hectar Plus Accounting",
    context: "At HectarApp",
    description:
      "A Saudi platform for property companies. I built its accounting service from scratch as a separate microservice, kept in sync with the existing Express services. Built with a team; my part is the accounting service.",
    stack: ["NestJS", "TypeScript", "MongoDB", "Redis", "AWS", "Bull"],
    links: [
      { kind: "site", label: "Visit site", url: "https://hectarplus.com" },
    ],
    diagram: "accounting",
  },
  {
    title: "ZATCA E-Invoicing",
    context: "At HectarApp",
    description:
      "Saudi businesses must send their tax invoices to ZATCA, the tax authority, as signed XML. Many developers use a paid provider; I built the integration directly in TypeScript.",
    stack: ["TypeScript", "XML", "SHA-256", "ECDSA"],
    links: [
      { kind: "doc", label: "ZATCA guideline", url: ZATCA_GUIDELINE },
    ],
    diagram: "zatca",
  },
  {
    title: "Live Location Tracking",
    context: "At DYNO Tech",
    description:
      "A server that receives rider locations, detects their status and pushes updates in real time. I also set up CI/CD on a VPS and ran it under PM2 with automatic restarts.",
    stack: ["NestJS", "Socket.IO", "MongoDB", "Firebase Cloud Messaging"],
    links: [],
    diagram: "tracking",
  },
  {
    title: "E-Commerce App",
    context: "Personal project",
    description:
      "A full-stack shop with a cart, wish list, Stripe payments, invoices, email and role-based access.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Cloudinary"],
    links: [
      { kind: "demo", label: "Demo", url: "https://eslam-mohamed78.github.io/E-Commerce-Web-App/" },
      { kind: "video", label: "Video", url: video("v1696969384/portfolio/ecommerce") },
      { kind: "code", label: "Backend code", url: github("E-Commerce-BackEnd") },
      { kind: "code", label: "Frontend code", url: github("E-Commerce-Web-App") },
    ],
    image: ecommerceProjectImg,
    alt: "Screenshot of the e-commerce app",
  },
  {
    title: "Chat App",
    context: "Personal project",
    description:
      "Real-time one-to-one and group chat with admin-managed membership, notifications and authentication.",
    stack: ["React", "Node.js", "Express", "Socket.IO", "MongoDB"],
    links: [
      { kind: "demo", label: "Demo", url: "https://fe-mern-chat.onrender.com/" },
      { kind: "video", label: "Video", url: video("v1696970721/portfolio/MERN-Chat-App_ajjscx") },
      { kind: "code", label: "Backend code", url: github("MERN-Chat-App-Backend") },
      { kind: "code", label: "Frontend code", url: github("MERN-Chat-App-Frontend") },
    ],
    image: mernChatProjectImg,
    alt: "Screenshot of the chat app",
  },
  {
    title: "Online Game Store",
    context: "Personal project",
    description:
      "A game browser with categories, platforms, sorting, a demo video for each game and protected routes.",
    stack: ["React", "Redux", "Bootstrap", "SCSS"],
    links: [
      { kind: "demo", label: "Demo", url: "https://eslam-mohamed78.github.io/Game-Over/" },
      { kind: "video", label: "Video", url: video("v1696971446/portfolio/gameover_rfglpp") },
      { kind: "code", label: "Code", url: github("Game-Over") },
    ],
    image: gameOverProjectImg,
    alt: "Screenshot of the online game store",
  },
  {
    title: "Ideanest Backend",
    context: "Personal project",
    description: "A backend with refresh tokens, localization and Redis caching.",
    stack: ["NestJS", "TypeScript", "MongoDB", "Redis", "Docker"],
    links: [{ kind: "code", label: "Code", url: github("Ideanest_Backend") }],
    image: ideanestProjectImg,
    alt: "Screenshot of the Ideanest backend repository on GitHub",
  },
];

export const skillGroups = [
  { name: "Languages", skills: ["TypeScript", "JavaScript"] },
  {
    name: "Frameworks and APIs",
    skills: ["Node.js", "NestJS", "Express", "Socket.IO", "REST API design", "GraphQL", "Apollo"],
  },
  {
    name: "Data",
    skills: ["MongoDB", "Mongoose", "PostgreSQL", "Redis", "Bull", "Firebase"],
  },
  {
    name: "Infrastructure",
    skills: ["AWS", "Docker", "CI/CD", "VPS", "Git", "GitHub"],
  },
] as const;
