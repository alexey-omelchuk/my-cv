import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "Alexey Omelchuk – CV",
  description: "CV of Alexey Omelchuk: AI Engineer (secure AI agents) and offensive security (eCPPTv3, eJPTv2).",
  alternates: { languages: { es: "/es", en: "/en" } },
};

export default function Page() {
  return <HomePage lang="en" />;
}
