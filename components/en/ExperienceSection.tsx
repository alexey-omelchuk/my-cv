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
    type: "Internship",
    dates: "Oct 2026 – Present",
    location: "Valencia, Spain",
    current: true,
    summary:
      "VEKAI team, Nunsys Group's private and secure AI platform for organizations. I build secure AI agents for VEKAI and client projects, from spec to deployment, tests, measurements and demos.",
    points: [
      "Code execution sandbox: one isolated Docker container per chat where the LLM runs Python and produces charts and reports (no network, read-only, CPU/RAM quotas). About 100 MB per session; 40 concurrent chats on 2 vCPU / 8 GB.",
      "Secure browser agent: a Chromium per session behind an anti-SSRF egress proxy, live view in the chat, web search, human approval of sensitive actions, malware scanning and audit log. 16/16 acceptance tests.",
      "Interactive artifacts: React dashboards compiled and run in the user's browser inside an isolated iframe, with zero load on the server; shared state, login, per-user CRUD and sharing.",
      "Multi-agent assistants (LangChain, LangGraph, Deep Agents, Pydantic AI) with RAG on ChromaDB over ERP data and APIs, on Azure OpenAI; agent skills stored in the database and managed from the chat.",
      "Manufacturing client: agent that turns lab Excel files into its official technical datasheet PDF.",
      "Capacity, RAM and token-cost measurements and a multi-tenant rollout proposal for VEKAI (gVisor or Azure Container Apps); LiteLLM cost limits.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "Pydantic AI", "RAG", "Azure OpenAI", "Docker", "Playwright", "MCP"],
  },
  {
    role: "Forward Deployed Engineer (Offensive Security & AI)",
    company: "CISEC",
    logo: "/logos/cisec.webp",
    logoBg: "bg-transparent",
    type: "Internship",
    dates: "Oct 2026 – Dec 2026",
    location: "Valencia, Spain",
    summary:
      "Early-stage AI cybersecurity startup (Lanzadera accelerator). Working with clients and the CTO, I delivered pentests and built the tooling each one needed.",
    points: [
      "Authorized external black-box pentests: recon of services, versions, TLS and CVEs under signed scope and authorization. Findings reported with HTTP evidence, CVSS and OWASP Top 10.",
      "ORDAL, an AI-driven pentest platform (Go, React/TypeScript, Python, PostgreSQL): automated OSINT reconnaissance feeding the AI engine, asset management module and full UI redesign.",
      "OSINTCisec: attack surface discovery (theHarvester, subfinder, dnsx, httpx) on Docker and GCP.",
      "Pentest scoping tool: 6,800+ technology fingerprints and an effort estimate per asset.",
      "Presales: client meetings, pentest proposals (e.g. ISO 27001 external perimeter test), PoC agreements.",
      "Safe testing in production: strict rate limits and stop rules to avoid service impact.",
    ],
    stack: ["Penetration Testing", "OSINT", "OWASP Top 10", "Go", "React", "TypeScript", "Python", "PostgreSQL", "GCP", "Docker"],
  },
  {
    role: "Co-Founder",
    company: "CalexIA",
    logo: "/logos/calexia.webp",
    logoBg: "bg-gradient-to-br from-[#0a0f2c] to-[#1c0f3a]",
    type: "Self-employed",
    dates: "Jan 2025 – Present",
    location: "Spain · Remote",
    current: true,
    summary:
      "AI automation and software consultancy for small businesses that I co-founded: process automation, AI integration and custom software.",
    points: [
      "RAG assistants to chat with internal documents, manuals and contracts.",
      "WhatsApp assistant for real-estate agencies: lead qualification and appointment scheduling.",
      "Invoice and receipt extraction from photos into accounting, voice agents and support assistants.",
      "Scoping and proposals for clients, e.g. ERP–WooCommerce API integration for a B2B food manufacturer.",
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
              WORK <br />
              <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow font-bold">
                EXPERIENCE
              </span>
            </h2>
            <p className="text-white/90 mt-4 uppercase tracking-[0.3em] text-[10px] italic">
              <b><EncryptedText text="Secure AI agents & offensive security, in production" /></b>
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
