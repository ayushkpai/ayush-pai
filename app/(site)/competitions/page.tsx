import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { CompetitionsSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Competitions — Ayush Pai",
  description: "Competitions Ayush Pai has taken part in.",
};

export default function CompetitionsPage() {
  return (
    <PageContainer>
      <CompetitionsSection />
    </PageContainer>
  );
}
