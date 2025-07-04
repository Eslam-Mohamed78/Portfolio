import React from "react";
import { LuGraduationCap } from "react-icons/lu";
import ecommerceProjectImg from "@/public/ecommerce-app.png";
import mernChatProjectImg from "@/public/mern-chat.png";
import moviesPlatformProjectImg from "@/public/movies-platform.png";
import gameOverProjectImg from "@/public/game-over.png";
import ideanestProjectImg from "@/public/ideanest.png";
import routeCompanyImg from "@/public/routeCompany.jpg";
import leanNodeCompanyImg from "@/public/leanNodeCompany.jpg";
import dynoCompanyImg from "@/public/dynoCompany.jpg";
import reactIcon from "@/public/react.svg";
import bootstrapIcon from "@/public/bootstrap.svg";
import chakrauiIcon from "@/public/chakra-ui.svg";
import cloudinaryIcon from "@/public/cloudinary.svg";
import expressIcon from "@/public/expressjs.svg";
import mongodbIcon from "@/public/mongodb.svg";
// import nextjsIcon from "@/public/nextjs.svg";
import nodejsIcon from "@/public/nodejs.svg";
import reduxIcon from "@/public/redux.svg";
import scssIcon from "@/public/scss.svg";
import socketioIcon from "@/public/socket-io.svg";
import stripeIcon from "@/public/stripe.svg";
import typescriptIcon from "@/public/typescript.svg";
import nestjsIcon from "@/public/nestjs.svg";
import redisIcon from "@/public/redis.svg";
import dockerIcon from "@/public/docker.svg";
import rapidapiIcon from "@/public/rapid-api.png";
import pharaohCompanyImg from "@/public/pharaohsoft.jpeg";
import hectarCompanyImg from "@/public/hectar.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Education",
    hash: "#education",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const educationData = [
  {
    title: "Graduated with Bachelor of Computer Engineering",
    location: "Tanta University",
    description: `• Completed a 5-year Computer Engineering program at the Faculty of Engineering, graduating with a GPA of 3.18/4.0. Gained a strong foundation in both theoretical and applied aspects through diverse coursework including image processing, computer vision, statistics, and information technology.
• Developed the Eduvation Learning Platform as a graduation project, A full-stack e-learning system featuring live sessions and real-time chat demonstrating the ability to build scalable, interactive applications that integrate modern technologies into education.`,
    icon: React.createElement(LuGraduationCap),
    date: "2020 - 2024",
    stack: [
      "Software Development",
      "Teamwork",
      "Machine Learning",
      "Computer Vision",
      "Programming",
    ],
  },
] as const;

export const experiencesData = [
  {
    title: "Full-time Backend Developer (Remote)",
    location: "HectarApp, Saudi-Riyadh",
    description: `• Integrated ZATCA e-invoicing with Hectar platform, achieving 100% compliance with Saudi tax authority requirements and enabling automatic generation and delivery of e-invoices.
• Built an accounting microservice from scratch that processes over 2,000+ transactions per minute with 99.99% uptime, supporting financial operations across multiple real estate projects.
• Collaborated with cross-functional teams across product, QA, and design to deliver accounting features on time, contributing to a 30% increase in platform adoption by enterprise clients.
• Refined secure, RESTful APIs that connected accounting modules with existing services, improving data sync efficiency by 40%.
• Implemented unit, integration, and end-to-end tests, achieving over 90% test coverage and ensuring system reliability in production.`,
    icon: hectarCompanyImg,
    url: "https://www.linkedin.com/company/hectarapp/about/",
    date: "12/2024 - present",
    stack: [
      "Microservices",
      "Redis",
      "AWS",
      "TypeScript",
      "Nest.js",
      "MongoDB",
      "Mongoose",
      "Message queue",
    ],
  },
  {
    title: "Part-time Backend Developer (Remote)",
    location: "Pharaoh Soft, Egypt",
    description: `• Integrated Paymob payment gateway, enabling seamless online transactions and expanding payment coverage for end-users.
• Refactored over 3,000 lines of legacy code in Eventorize, improving backend performance, reducing load times by 30%, and increasing developer efficiency for future feature rollout.
• Optimized MongoDB queries and Redis caching, decreasing DB read times by 35% and improving overall system throughput by 25%.`,
    icon: pharaohCompanyImg,
    url: "https://www.linkedin.com/company/pharaoh-soft-ltd/posts/?feedView=all",
    date: "12/2024 - 02/2025",
    stack: [
      "AWS",
      "Nest.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Docker",
      "Paymob",
    ],
  },
  {
    title: "Full-time Backend Developer (Remote)",
    location: "DYNO Tech, Egypt",
    description: `• Achieved a real-time location tracking and status detection server handling 5,000+ location updates per minute using Nest.js, Socket.IO, MongoDB, and Firebase Cloud Messaging.
• Deployed and maintained CI/CD pipelines across VPS infrastructure, reducing deployment errors by 90% and speeding up rollout times to under 3 minutes per release.
• Analyzed backend performance using PM2, achieving 80%+ CPU utilization efficiency and enabling auto-restart on failure to maintain 99.9% uptime.
• Designed a role-based admin dashboard supporting 3+ distinct permission levels, now used daily by operations and logistics managers across multiple businesses.
• Contributed to successful production deployment of voltrack rider on Google Play, reaching 100+ active users within the first release cycle and scaling rapidly.`,
    // icon: React.createElement(SiNestjs),
    icon: dynoCompanyImg,
    url: "https://www.linkedin.com/company/dynootech/posts/?feedView=all",
    date: "7/2024 - 12/2024",
    stack: [
      "Nest.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Firebase",
      "Docker",
      "Socket.io",
      "CI/CD",
      "SaaS Development",
      "Realtime Programming",
      "VPS Management",
    ],
  },
  {
    title: "Full-time Frontend Developer (Remote)",
    location: "Lean Node Venture Studio, Saudi-Riyadh",
    description: `• Improved over 20+ UI components for the Know Your Business (KYP) platform using Next.js, improving user engagement and system navigation flow.
• Implemented responsive layouts and accessibility features, increasing platform usability across devices by 40% based on user testing results.
• Built interactive, user-friendly interfaces for file and folder management, enabling users to upload, tag, and organize hundreds of documents related to government contracts and compliance workflows.
• Collaborated on the Saudi Hackathon project for the Fourth Industrial Revolution Awareness Initiative, contributing to a real-time web dashboard used during national demo sessions.`,
    // icon: React.createElement(FaReact),
    icon: leanNodeCompanyImg,
    url: "https://www.linkedin.com/company/leannode/posts/?feedView=all",
    date: "2/2024 - 6/2024",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Ant Design",
      "Agile",
    ],
  },
  {
    title: "Full-Stack (MERN) Internship",
    location: "Route, Egypt",
    description: `At Route, I contributed to developing responsive interfaces using HTML, CSS, and JavaScript
        while optimizing APIs with Node.js and MongoDB for seamless data flow. I collaborated with the team to debug,
        enhance features, and ensure scalability, improving user experience and system performance.`,
    // icon: React.createElement(CgWorkAlt),
    icon: routeCompanyImg,
    url: "https://www.linkedin.com/company/routeacademy/",
    date: "12/2022 - 09/2023",
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TypeScript",
      "Tailwind",
    ],
  },
] as const;

export const projectsData = [
  {
    title: "Full Stack E-Commerce App",
    description: `Stripe Payment Gateway - Send Email - Generate Invoice - User Cart - Wish List - Protected Routing -
			Authentication - Authorization - Validation.`,
    stackIcons: [
      reactIcon,
      bootstrapIcon,
      nodejsIcon,
      mongodbIcon,
      cloudinaryIcon,
      expressIcon,
      stripeIcon,
    ],
    imageUrl: ecommerceProjectImg,
    videoUrl:
      "https://res.cloudinary.com/dayeympjm/video/upload/v1696969384/portfolio/ecommerce.mp4",
    liveDemo: "https://eslam-mohamed78.github.io/E-Commerce-Web-App/",
    frontendRepo: "https://github.com/Eslam-Mohamed78/E-Commerce-Web-App",
    repo: "https://github.com/Eslam-Mohamed78/E-Commerce-BackEnd",
  },
  {
    title: "Full Stack Chat App",
    description: `Main-Features: Real-time chatting, One-to-one chat, Group chat (add & remove members only by admin - update group
        name - leave group), Notification, Authentication.`,
    stackIcons: [
      reactIcon,
      chakrauiIcon,
      nodejsIcon,
      mongodbIcon,
      cloudinaryIcon,
      expressIcon,
      socketioIcon,
    ],
    imageUrl: mernChatProjectImg,
    videoUrl:
      "https://res.cloudinary.com/dayeympjm/video/upload/v1696970721/portfolio/MERN-Chat-App_ajjscx.mp4",
    liveDemo: "https://fe-mern-chat.onrender.com/",
    frontendRepo: "https://github.com/Eslam-Mohamed78/MERN-Chat-App-Frontend",
    repo: "https://github.com/Eslam-Mohamed78/MERN-Chat-App-Backend",
  },
  {
    title: "Online-Gaming Store",
    description: `Main Features: Browse gmaes from different categories, platforms, sorts and demo video for each game with full details,
    Reduxt for state management, Authentication, Vlidation, ProtectedRouting.`,
    stackIcons: [reactIcon, bootstrapIcon, reduxIcon, scssIcon],
    imageUrl: gameOverProjectImg,
    videoUrl:
      "https://res.cloudinary.com/dayeympjm/video/upload/v1696971446/portfolio/gameover_rfglpp.mp4",
    liveDemo: "https://eslam-mohamed78.github.io/Game-Over/",
    repo: "https://github.com/Eslam-Mohamed78/Game-Over",
  },
  // {
  //   title: "Noxe-Movies Platform",
  //   description: `Main Features: TrendingMovies, TVSeries, Actors, TrendingSlider, TVshow, Authentication, Validation.`,
  //   stackIcons: [reactIcon, bootstrapIcon, rapidapiIcon],
  //   imageUrl: moviesPlatformProjectImg,
  //   videoUrl:
  //     "https://res.cloudinary.com/dayeympjm/video/upload/v1696970706/portfolio/Noxe-Movies-Platform_o67aal.mp4",
  //   liveDemo: "https://eslam-mohamed78.github.io/Noxe-Movies-Platform/",
  //   repo: "https://github.com/Eslam-Mohamed78/Noxe-Movies-Platform",
  // },
  {
    title: "Ideanest_Backend",
    description: `Main Features: RefreshToken, Localization, Redis-Caching`,
    stackIcons: [
      nestjsIcon,
      typescriptIcon,
      redisIcon,
      dockerIcon,
      mongodbIcon,
    ],
    imageUrl: ideanestProjectImg,
    videoUrl: "",
    liveDemo: "https://github.com/Eslam-Mohamed78/Ideanest_Backend",
    repo: "https://github.com/Eslam-Mohamed78/Ideanest_Backend",
  },
] as const;

export const skillsData = [
  "JavaScript",
  "Node.js",
  "Express",
  "Nest.js",
  "MongoDB",
  "Mongoose",
  "Firebase",
  "Socket.IO",
  "Docker",
  "Redis",
  "TypeScript",
  "PostgreSQL",
  "Git",
  "VPS",
  "GitHub",
  "GraphQL",
  "Apollo",
  "RESTful API design",
  "security principles",
  "DevOps practices",
  "Problem-Solving",
  "Communication",
  "Team-Work",
] as const;
