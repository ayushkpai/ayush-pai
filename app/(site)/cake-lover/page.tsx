import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { CakeLoverSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Cake Lover — Ayush Pai",
  description: "The Cake Lover — a science fiction story by Ayush Pai.",
};

export default function CakeLoverPage() {
  return (
    <PageContainer>
      <CakeLoverSection />
    </PageContainer>
  );
}
