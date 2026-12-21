import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "CV de Alexey Omelchuk",
  description: "Currículum de Alexey Omelchuk: AI Engineer (agentes de IA seguros) y seguridad ofensiva (eCPPTv3, eJPTv2).",
  alternates: { languages: { es: "/es", en: "/en" } },
};

export default function Page() {
  return <HomePage lang="es" />;
}
