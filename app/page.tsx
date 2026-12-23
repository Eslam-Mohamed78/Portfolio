import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import SectionDivider from "@/components/section-divider";
import Skills from "@/components/skills";

export const metadata = { alternates: { canonical: "/" } };

// re-render daily so the footer year stays current without a redeploy
export const revalidate = 86400;

export default function Home() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex flex-col items-center px-4 outline-none"
    >
      <Intro />
      <SectionDivider />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
