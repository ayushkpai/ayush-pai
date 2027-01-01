import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { AboutSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "About — Ayush Pai",
  description: "About Ayush Pai — languages, frameworks, editors, and Rubix cubes he can solve.",
};

export default function AboutPage() {
  return (
    <PageContainer>
      <AboutSection />
    </PageContainer>
  );
}
