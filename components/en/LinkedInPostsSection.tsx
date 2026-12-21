"use client";
import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { 
  IconRobot, IconBrandWhatsapp, IconReceipt2, IconSpy, 
  IconHeadset, IconBrandLinkedin, IconDatabase, 
  IconMessageCode
} from "@tabler/icons-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { EncryptedText } from "../ui/encrypted-text";

export function LinkedInPostsSection() {
  return (
    <section className="py-24 bg-transparent relative z-10" id="experiments">
      <div className="max-w-[98vw] mx-auto px-4">
        
        {/* Title */}
        <div className="text-center mb-16 flex flex-col items-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <h2 className="text-4xl md:text-8xl font-bold text-white font-[family-name:var(--font-syne)] uppercase tracking-tighter leading-tight">
            AI POSTS <br />
            <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent text-glow font-bold">
                &nbsp;&nbsp; ON LINKEDIN
            </span>
            </h2>
            
            {/* Subtitle */}
            <b><div className="text-white/90 mt-8 uppercase tracking-[0.15em] md:tracking-[0.3em] text-[9px] md:text-[11px] italic max-w-[85vw] md:max-w-2xl mx-auto leading-relaxed">
            <EncryptedText 
                text="Demos published on my LinkedIn" 
                revealDelayMs={30}
            />
            </div></b>
        </motion.div>
        </div>

        {/* Bento grid for 8 items without gaps */}
        <BentoGrid className="max-w-7xl mx-auto gap-6 md:auto-rows-[25rem]">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={<span className="text-slate-400 text-xs leading-relaxed">{item.description}</span>}
              header={<PostHeader src={item.image} link={item.link} />}
              icon={item.icon}
              className={
                i === 0 || i === 3 
                ? "md:col-span-2" 
                : i === 7 
                ? "md:col-span-3" // last item closes the grid
                : "md:col-span-1"
              }
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}

const PostHeader = ({ src, link }: { src: string, link: string }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex flex-1 w-full h-full min-h-[12rem] rounded-xl overflow-hidden relative group cursor-pointer border border-white/5 bg-[#0a0a0a]"
  >
    <Image
      src={src}
      alt="LinkedIn post preview"
      fill
      className="object-cover object-top transition-transform duration-700 group-hover:scale-105 brightness-[0.7] group-hover:brightness-100"
    />
    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
      <div className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full font-bold text-[10px] uppercase tracking-widest">
        VIEW POST <IconBrandLinkedin size={14} className="text-blue-600" />
      </div>
    </div>
  </a>
);

const items = [
  {
    title: "AI with memory: chat with your data",
    description: "A RAG system that understands your documents. It answers internal questions in seconds, using real information only.",
    image: "/img/posts/rag.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_te-imaginas-tener-un-asistente-247-que-activity-7380870684236914689-DegT",
    icon: <IconRobot className="h-4 w-4 text-cyan-400" />,
  },
  {
    title: "Selling while you sleep",
    description: "Lead qualification and scheduling on WhatsApp. A smart assistant for real-estate agencies that works 24/7.",
    image: "/img/posts/inmo.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_inmobiliaria-activity-7381957860190044161-C7VR",
    icon: <IconBrandWhatsapp className="h-4 w-4 text-emerald-400" />,
  },
  {
    title: "Goodbye to the receipts spreadsheet",
    description: "From a photo to your accounting in seconds. AI extracts the data automatically and saves hours of admin work.",
    image: "/img/posts/facturas.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_facturas-y-tickets-activity-7376230846871195648-aqUt",
    icon: <IconReceipt2 className="h-4 w-4 text-violet-400" />,
  },
  {
    title: "Chatbots with their own style",
    description: "Tired of generic bots, I built custom logic with React and n8n so the chat becomes part of your brand.",
    image: "/img/posts/chatbot-custom3.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_transforma-tu-web-con-un-chatbot-100-%C3%BAnico-activity-7354967017767997440-bg7q",
    icon: <IconDatabase className="h-4 w-4 text-cyan-400" />,
  },
  {
    title: "Real customer support",
    description: "AI that understands voice notes and images, so your team stops answering the same questions again and again.",
    image: "/img/posts/whatsapp-pro.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_y-si-pudieras-atender-a-todos-tus-clientes-activity-7359299959705206784-n0MU",
    icon: <IconMessageCode className="h-4 w-4 text-emerald-400" />,
  },
  {
    title: "Calls that resolve themselves",
    description: "Voice agents for repetitive questions. Customers get instant answers without anyone picking up the phone.",
    image: "/img/posts/llamadas.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_el-70-de-las-llamadas-que-atiendes-cada-activity-7373615409054375936-DN5r",
    icon: <IconHeadset className="h-4 w-4 text-violet-400" />,
  },
  {
    title: "Research before you write",
    description: "My scraper researches companies in depth so your cold messages don't read like generic spam.",
    image: "/img/posts/leads.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_scraper-para-conseguir-informaci%C3%B3n-importante-activity-7371974677008728069-K-gZ",
    icon: <IconSpy className="h-4 w-4 text-cyan-400" />,
  },
  {
    title: "Your company, connected to RAG",
    description: "AI connected to your manuals and contracts. Your organization's knowledge available to the team in one click.",
    image: "/img/posts/rag2.webp",
    link: "https://www.linkedin.com/posts/alexey-omelchuk_agente-rag-activity-7374676142429122560-Ohdl",
    icon: <IconRobot className="h-4 w-4 text-cyan-400" />,
  },
];