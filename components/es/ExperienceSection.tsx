"use client";
import React from "react";
import { motion } from "framer-motion";
import { IconBriefcase, IconChevronRight } from "@tabler/icons-react";
import { EncryptedText } from "../ui/encrypted-text";

interface Job {
  role: string;
  company: string;
  type: string;
  dates: string;
  location: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
  logo?: string;
  logoBg?: string;
}

const jobs: Job[] = [
  {
    role: "AI Engineer – Secure AI Agents",
    company: "Nunsys Group · VEKAI",
    logo: "/logos/nunsys.webp",
    logoBg: "bg-white",
    type: "Prácticas",
    dates: "Oct. 2026 – Actualidad",
    location: "Valencia, España",
    current: true,
    summary:
      "Equipo de VEKAI, la plataforma de IA privada y segura para empresas de Nunsys Group. Desarrollo agentes de IA seguros para VEKAI y proyectos de clientes, de la especificación al despliegue, pruebas, mediciones y demos.",
    points: [
      "Sandbox de ejecución de código: un contenedor Docker aislado por chat donde el LLM ejecuta Python y genera gráficos e informes (sin red, solo lectura, cuotas de CPU/RAM). Unos 100 MB por sesión; 40 chats a la vez en 2 vCPU / 8 GB.",
      "Agente de navegación seguro: un Chromium por sesión tras un proxy anti-SSRF, vista en directo en el chat, búsqueda web, aprobación humana de acciones sensibles, antivirus y auditoría. 16/16 pruebas de aceptación.",
      "Artefactos interactivos: dashboards React compilados y ejecutados en el navegador del usuario dentro de un iframe aislado, sin carga en el servidor; estado compartido, login, CRUD por usuario y compartir.",
      "Asistentes multiagente (LangChain, LangGraph, Deep Agents, Pydantic AI) con RAG sobre ChromaDB, datos de ERP y APIs, en Azure OpenAI; skills del agente guardadas en base de datos y gestionadas desde el chat.",
      "Cliente industrial: agente que convierte Excel de laboratorio en su ficha técnica oficial en PDF.",
      "Medición de capacidad, RAM y coste en tokens, y propuesta de despliegue multiempresa en VEKAI (gVisor o Azure Container Apps); límites de coste con LiteLLM.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "Pydantic AI", "RAG", "Azure OpenAI", "Docker", "Playwright", "MCP"],
  },
  {
    role: "Forward Deployed Engineer (Offensive Security & AI)",
    company: "CISEC",
    logo: "/logos/cisec.webp",
    logoBg: "bg-transparent",
    type: "Prácticas",
    dates: "Oct. 2026 – Dic. 2026",
    location: "Valencia, España",
    summary:
      "Startup de ciberseguridad con IA (Lanzadera). Trabajando con clientes y con el CTO, hice pentests y construí las herramientas que cada uno necesitaba.",
    points: [
      "Pentests externos autorizados de caja negra: reconocimiento de servicios, versiones, TLS y CVE con alcance y autorización firmados. Hallazgos documentados con evidencias HTTP, CVSS y OWASP Top 10.",
      "ORDAL, plataforma de pentesting con IA (Go, React/TypeScript, Python, PostgreSQL): reconocimiento OSINT automatizado que alimenta al motor de IA, módulo de gestión de activos y rediseño completo de la interfaz.",
      "OSINTCisec: descubrimiento de superficie de ataque (theHarvester, subfinder, dnsx, httpx) en Docker y GCP.",
      "Herramienta para dimensionar pentests: más de 6.800 huellas de tecnologías y estimación de esfuerzo por activo.",
      "Preventa: reuniones con clientes, propuestas de pentest (p. ej. perímetro externo para ISO 27001), acuerdos de PoC.",
      "Pruebas seguras en producción: límites de ritmo y reglas de parada para no afectar al servicio.",
    ],
    stack: ["Pentesting", "OSINT", "OWASP Top 10", "Go", "React", "TypeScript", "Python", "PostgreSQL", "GCP", "Docker"],
  },
  {
    role: "Co-Founder",
    company: "CalexIA",
    logo: "/logos/calexia.webp",
    logoBg: "bg-gradient-to-br from-[#0a0f2c] to-[#1c0f3a]",
    type: "Autónomo",
    dates: "Ene. 2025 – Actualidad",
    location: "España · Remoto",
    current: true,
    summary:
      "Consultora de automatización con IA y software para pymes que cofundé: automatización de procesos, integración de IA y software a medida.",
    points: [
      "Asistentes RAG para conversar con documentos internos, manuales y contratos.",
      "Asistente de WhatsApp para inmobiliarias: cualificación de leads y agenda de citas.",
      "Extracción de facturas y tickets desde fotos hacia contabilidad, agentes de voz y asistentes de soporte.",
      "Análisis y propuestas para clientes, p. ej. integración por API entre un ERP y WooCommerce para un fabricante de alimentación B2B.",
    ],
    stack: ["Python", "Next.js", "LangChain", "n8n", "Docker"],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="w-full bg-transparent relative z-10 py-24">
      <div className="max-w-[98vw] mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-8xl font-bold text-white font-[family-name:var(--font-syne)] uppercase tracking-tighter leading-none">
              EXPERIENCIA <br />
              <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow font-bold">
                PROFESIONAL
              </span>
            </h2>
            <p className="text-white/90 mt-4 uppercase tracking-[0.3em] text-[10px] italic">
              <b><EncryptedText text="Agentes de IA seguros y seguridad ofensiva, en producción" /></b>
            </p>
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          {jobs.map((job, i) => (
            <motion.article
              key={job.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-black/40 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-white/5 pb-8">
                <div className="flex items-start gap-5">
                  {job.logo ? (
                    <div className={`h-16 w-16 md:h-20 md:w-20 shrink-0 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center ${job.logoBg ?? "bg-white"} ${job.logoBg === "bg-transparent" ? "" : "p-2"}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={job.logo} alt={`${job.company} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
                    </div>
                  ) : (
                    <div className="h-16 w-16 md:h-20 md:w-20 shrink-0 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <IconBriefcase className="text-cyan-400 h-8 w-8" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight font-[family-name:var(--font-syne)]">
                      {job.role}
                    </h3>
                    <p className="text-cyan-400/90 text-base md:text-lg font-medium mt-1">
                      {job.company} · {job.type}
                    </p>
                    <p className="text-slate-500 text-sm mt-1">{job.location}</p>
                  </div>
                </div>
                <div className="flex items-center px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-cyan-400 text-[10px] md:text-xs font-mono whitespace-nowrap self-start">
                  {job.current && (
                    <span className="relative flex h-2 w-2 mr-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                    </span>
                  )}
                  {job.dates}
                </div>
              </div>

              <p className="text-slate-300 text-base md:text-lg leading-relaxed font-light mt-8">{job.summary}</p>

              <ul className="mt-6 space-y-3">
                {job.points.map((point, j) => (
                  <li key={j} className="flex items-start gap-3 text-slate-300 text-sm md:text-base leading-relaxed font-light">
                    <IconChevronRight className="h-4 w-4 mt-1 shrink-0 text-emerald-400/70" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-8">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-white/[0.03] border border-white/5 rounded-lg text-[11px] font-bold text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
