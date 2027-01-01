import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { TestimonialsSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Testimonials — Ayush Pai",
  description: "What people say about Ayush Pai.",
};

export default function TestimonialsPage() {
  return (
    <PageContainer>
      <TestimonialsSection />
    </PageContainer>
  );
}
