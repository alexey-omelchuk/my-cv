"use client";
import React from 'react'
import { Spotlight } from '@/lib/Spotlight'
import { Text2GenerateEffect } from '../ui/text2-generate-effect'
import { FaBriefcase, FaFilePdf, FaLinkedin, FaUser, FaUserAstronaut } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { MagicButton } from '../MagicButton'
import { SocialMagicIcon } from '../ui/SocialMagicIcon'
import { StaggerWrapper } from '../ui/StaggerWrapper'
import ScrollIndicator from '../ScrollIndicator';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { siteConfig } from '@/site.config';

export const Hero = () => {
    const scrollToNext = () => {
        // Busca la sección por ID (asegúrate de que tu siguiente sección tenga id="education")
        const nextSection = document.getElementById('about') || document.getElementById('services');
        nextSection?.scrollIntoView({ behavior: 'smooth' });
    };

    const socials = [
        { id: 1, icon: <FaLinkedin className="h-5 w-5" />, link: "https://www.linkedin.com/in/alexey-omelchuk/" },
        { id: 2, icon: <FaGithub className="h-5 w-5" />, link: "https://github.com/alexey-omelchuk" },
        { id: 3, icon: <Mail className="h-5 w-5" />, link: "mailto:alexeyeuk@gmail.com" },
    ];

    const purpleGradient = "bg-[conic-gradient(from_90deg_at_50%_50%,#CBACF9_0%,#A855F7_50%,#CBACF9_100%)]";
    const redGradient = "bg-[conic-gradient(from_90deg_at_50%_50%,#FF0000_0%,#7F0000_50%,#FF0000_100%)]";

    return (
        <div className="min-h-[100svh] w-full flex flex-col items-center relative overflow-hidden bg-transparent pt-24 pb-6 md:pt-28 md:pb-8 [@media(min-width:768px)_and_(max-height:760px)]:pt-20">
            <Spotlight className="-top-40 left-0 md:left-60 h-screen w-[80vw]" fill="cyan" />

            {/* Language selector */}
            <div className="absolute top-6 left-6 md:top-10 md:left-12 z-[100]">
                <StaggerWrapper delay={0.5}>
                    <div className="animate-item opacity-0 md:filter md:blur-[8px] translate-y-2 md:translate-y-4">
                        <LanguageSwitcher current="es" />
                    </div>
                </StaggerWrapper>
            </div>

            {/* Social links */}
            <div className="absolute top-6 right-6 md:top-10 md:right-12 z-[100]">
                <StaggerWrapper delay={0.5}>
                    <div className="animate-item opacity-0 md:filter md:blur-[8px] translate-y-2 md:translate-y-4 flex gap-4">
                        {socials.map((social) => (
                            <SocialMagicIcon key={social.id} icon={social.icon} link={social.link} />
                        ))}
                    </div>
                </StaggerWrapper>
            </div>

            <div className="flex-1 w-full relative z-10 flex flex-col items-center justify-center text-center px-4 md:px-6">
                <div className="flex flex-col gap-y-1 md:gap-y-3">
                    <Text2GenerateEffect
                        words="Hola, Soy"
                        className="text-5xl md:text-7xl lg:text-[8rem] [@media(min-width:768px)_and_(max-height:760px)]:text-7xl font-bold text-white font-[family-name:var(--font-syne)] uppercase tracking-tighter"
                    />
                    <Text2GenerateEffect
                        words="ALEXEY OMELCHUK"
                        className="text-5xl md:text-7xl lg:text-[8rem] [@media(min-width:768px)_and_(max-height:760px)]:text-7xl font-bold font-[family-name:var(--font-syne)] uppercase tracking-tighter text-glow pb-2"
                        wordClassName="bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent pb-2"
                    />

                    <StaggerWrapper delay={1.5}>
                        <div className="animate-item opacity-0 md:filter md:blur-[10px] translate-y-2 md:translate-y-4 mt-1">
                            <b><p className="text-white/90 uppercase tracking-[0.4em] text-[9px] md:text-sm italic">
                                AI Engineer / Seguridad Ofensiva (eCPPTv3, eJPTv2)
                            </p></b>
                        </div>
                    </StaggerWrapper>
                </div>

                <StaggerWrapper delay={2.0}>
                    <div className="animate-item opacity-0 md:filter md:blur-[10px] translate-y-1 md:translate-y-4 mt-10 md:mt-14 flex flex-row items-center justify-center gap-2 md:gap-4 w-full max-w-[95vw] md:max-w-none mx-auto">

                        <MagicButton
                            text="Sobre mí"
                            handleClick={scrollToNext}

                            icon={<FaUserAstronaut className="mr-1 text-white text-xl" />}
                            gradientColor={purpleGradient}
                            otherClasses="!w-full px-3 md:px-7 text-sm whitespace-nowrap"
                        />



                        <a href={siteConfig.cvPdf.es} download className="flex-1 md:flex-none">
                            <MagicButton
                                text="Descargar CV"
                                icon2={<FaFilePdf className="ml-4 text-white opacity-80 text-xl" />}
                                gradientColor={redGradient}
                                otherClasses="!w-full px-3 md:px-5 text-sm whitespace-nowrap"
                            />

                        </a>

                    </div>
                </StaggerWrapper>
            </div>
            {/* Scroll arrow: in the normal flow, always below the buttons and at the bottom of the screen */}
            <StaggerWrapper delay={2.3}>
                <div className="animate-item opacity-0 md:filter md:blur-[8px] translate-y-1 md:translate-y-4 relative z-10 mt-10 shrink-0">
                    <ScrollIndicator />
                </div>
            </StaggerWrapper>


        </div>
    );
};