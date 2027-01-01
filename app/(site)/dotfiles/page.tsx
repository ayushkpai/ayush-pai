import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { DotfilesSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "dotfiles — Ayush Pai",
  description: "Ayush Pai's personal Mac setup and dotfiles.",
};

export default function DotfilesPage() {
  return (
    <PageContainer>
      <DotfilesSection />
    </PageContainer>
  );
}
