import { HashRedirect } from "@/components/home/HashRedirect";
import { Hero } from "@/components/home/Hero";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { WritingSection } from "@/components/home/WritingSection";
import { SideProjectsSection } from "@/components/home/SideProjectsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { AboutSection } from "@/components/home/AboutSection";

export const revalidate = 3600;

export default function Page() {
  return (
    <>
      <HashRedirect />
      <Hero />
      <ProjectsSection />
      <WritingSection />
      <ExperienceSection />
      <SideProjectsSection />
      <SkillsSection />
      <AboutSection />
    </>
  );
}
