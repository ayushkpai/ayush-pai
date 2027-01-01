import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import { EventsSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Events — Ayush Pai",
  description: "Events Ayush Pai has participated in.",
};

export default function EventsPage() {
  return (
    <PageContainer>
      <EventsSection />
    </PageContainer>
  );
}
