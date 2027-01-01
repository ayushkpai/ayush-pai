import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { CertificatesSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Certificates — Ayush Pai",
  description: "Certificates earned by Ayush Pai.",
};

export default function CertificatesPage() {
  return (
    <PageContainer>
      <CertificatesSection />
    </PageContainer>
  );
}
