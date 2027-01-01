import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { PayItForwardSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pay It Forward — Ayush Pai",
  description: "Ways Ayush Pai has paid it forward.",
};

export default function PayItForwardPage() {
  return (
    <PageContainer>
      <PayItForwardSection />
    </PageContainer>
  );
}
