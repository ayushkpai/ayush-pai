import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { LinksSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Links — Ayush Pai",
  description: "Links to Ayush Pai's GitHub and Pai & Co.",
};

export default function LinksPage() {
  return (
    <PageContainer>
      <LinksSection />
    </PageContainer>
  );
}
