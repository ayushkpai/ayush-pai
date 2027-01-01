import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { ApSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "ap — Ayush Pai",
  description: "ap — the tiny interactive CLI for Ayush Pai's links.",
};

export default function ApPage() {
  return (
    <PageContainer>
      <ApSection />
    </PageContainer>
  );
}
