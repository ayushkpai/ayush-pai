import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { IgniteSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Ignite — Ayush Pai",
  description: "Ignite — Ayush Pai's zero-to-development macOS setup guide.",
};

export default function IgnitePage() {
  return (
    <PageContainer>
      <IgniteSection />
    </PageContainer>
  );
}
