import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { ProjectsSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Projects — Ayush Pai",
  description: "Projects by Ayush Pai — games, tools, and more.",
};

export default function ProjectsPage() {
  return (
    <PageContainer>
      <ProjectsSection />
    </PageContainer>
  );
}
