import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { certificates } from "../data";
import { ArrowUpRight, Award, Trophy, Bookmark, Sparkles, Terminal } from "lucide-react";
import DancingText from "./DancingText";

export default function Certificates() {
  const targetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);

  // Track vertical scroll progress of the target container to hijack the slide direction
  const { scrollYProgress } = useScroll({
    target: targetRef
  });

  // Calculate maximum left-ward travel distance dynamically so it never over-scrolls or under-scrolls
  useEffect(() => {
    const calculateRange = () => {
      if (trackRef.current) {
        const trackWidth = trackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        setScrollRange(Math.max(0, trackWidth - viewportWidth));
      }
    };

    calculateRange();
    const timer = setTimeout(calculateRange, 150);

    window.addEventListener("resize", calculateRange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateRange);
    };
  }, []);

  // Map scroll progress (0 to 1) to horizontal translation (0 to -scrollRange in px)
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);

  // Generates a mathematically perfect, symmetrical 24-point scalloped seal vector path matching the screenshot
  const getScallopedPath = () => {
    const points: string[] = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i * Math.PI) / 12;
      const r1 = 44; // outer radius
      const r2 = 38; // inner radius
      const r = i % 2 === 0 ? r1 : r2;
      const xPt = 50 + r * Math.cos(angle);
      const yPt = 50 + r * Math.sin(angle);
      points.push(`${xPt.toFixed(2)},${yPt.toFixed(2)}`);
    }
    return `M ${points.join(" L ")} Z`;
  };

  const scallopedPath = getScallopedPath();

  const getAwardImage = (id: string) => {
    switch (id) {
      case "cert-1": // DataQuest 2.0 (ThreatShield Security)
        return "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop";
      case "cert-2": // TechnoVIT 2024 (Coding Hackathon)
        return "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop";
      case "cert-3": // Web Works '24 (Innovative Tech)
        return "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600&auto=format&fit=crop";
      case "cert-4": // CRTFHQ Fellowship (Futuristic)
        return "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";
      case "cert-5": // Tata Power Internship (Energy Grid)
        return "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600&auto=format&fit=crop";
      case "cert-6": // VIT Chennai AI/ML (Neural Art)
        return "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop";
      case "cert-7": // Full Web Dev (Code Lines)
        return "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop";
      case "cert-8": // Food Stall (Vibrance Lights)
        return "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop";
      case "cert-9": // Team Coding
        return "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=600&auto=format&fit=crop";
      default:
        return "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";
    }
  };

  return (
    <section 
      ref={targetRef} 
      id="certificates" 
      className="relative h-[300vh] bg-[#030611] overflow-visible"
    >
      {/* Sticky viewport frame that locks active user scrolling in place */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center bg-[#030611]">
        
        {/* Ambient high-tech neon matrix background grids & light sparks */}
        <div className="absolute inset-0 tech-dot-grid opacity-[0.08] pointer-events-none" />
        <div className="absolute top-1/4 left-1/3 w-[35vw] h-[35vw] rounded-full bg-blue-900/5 glow-spot pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[40vw] h-[40vw] rounded-full bg-[#FF4B00]/3 glow-spot pointer-events-none" />
        
        {/* Massive editorial background word "Awards" with precise numeric counter */}
        <div className="absolute top-[5%] sm:top-[8%] left-[6%] md:left-[10%] select-none pointer-events-none z-0 text-left">
          <h2 className="font-serif text-[11vw] font-bold leading-none text-[#FF4B00]/5 tracking-tighter relative">
            Awards
            <span className="absolute -top-2 sm:-top-4 -right-10 sm:-right-14 font-mono text-[10px] sm:text-xs md:text-sm text-gray-500 font-black bg-[#FF4B00]/10 border border-[#FF4B00]/20 px-3 py-1 rounded-full select-none">
              ({certificates.length})
            </span>
          </h2>
        </div>

        {/* Dynamic & High-Impact Section Header - Placed strategically above the carousel */}
        <div className="relative z-10 px-[6vw] md:px-[10vw] mb-12 sm:mb-16 text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs text-[#FF4B00] tracking-[0.3em] uppercase font-bold flex flex-wrap items-center gap-2.5">
              05 / HONORS & RECOGNITIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight mt-3">
              <DancingText text="Distinguished" />{" "}
              <DancingText text="Accolades" className="italic text-[#FF4B00] font-normal" delayOffset={13} hoverColor="#white" />
              <DancingText text="." delayOffset={22} />
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-gray-400 max-w-sm font-light leading-relaxed">
            A curated registry of academic honors, competitive hackathon victories, and professional fellowships. Hardened through direct competition.
          </p>
        </div>

        {/* Horizontal scrollable row wrapper */}
        <div className="relative w-full overflow-visible z-10">
          <motion.div 
            ref={trackRef}
            style={{ x }}
            className="flex gap-6 sm:gap-8 px-[6vw] md:px-[10vw] w-max items-center"
          >
            {certificates.map((cert, idx) => {
              // Custom category abbreviation initials & matching icons
              const getBadgeMeta = (badgeText: string) => {
                const lower = badgeText.toLowerCase();
                if (lower.includes("winner")) return { tag: "WIN", icon: Trophy };
                if (lower.includes("runner")) return { tag: "RUN", icon: Award };
                if (lower.includes("idea")) return { tag: "IDE", icon: Sparkles };
                if (lower.includes("fellow")) return { tag: "FEL", icon: Bookmark };
                if (lower.includes("intern")) return { tag: "INT", icon: Terminal };
                if (lower.includes("acad")) return { tag: "ACA", icon: Award };
                if (lower.includes("cert")) return { tag: "CER", icon: Terminal };
                if (lower.includes("leader")) return { tag: "LEA", icon: Bookmark };
                return { tag: "PAR", icon: Trophy };
              };

              const meta = getBadgeMeta(cert.badgeText);
              const BadgeIcon = meta.icon;

              return (
                <motion.div
                  key={cert.id}
                  className="w-[300px] sm:w-[360px] md:w-[390px] h-[450px] sm:h-[490px] bg-gradient-to-br from-[#0e0f17] via-[#08090d] to-[#040508] rounded-[28px] border border-zinc-800/40 flex flex-col justify-between p-5 sm:p-7 hover:border-[#FF4B00]/40 hover:shadow-[0_20px_50px_rgba(255,75,0,0.15)] transition-all duration-500 group select-none text-left shrink-0 relative overflow-hidden"
                  whileHover={{ y: -6 }}
                >
                  {/* Premium Top Highlight line that ignites on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-zinc-800/40 to-transparent group-hover:via-[#FF4B00] transition-all duration-700" />

                  {/* High-impact background neon mist on hover */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#FF4B00]/4 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Top Row: Category Header & Premium Pill Year Label */}
                  <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 sm:pb-3.5 relative z-10">
                    <span className="font-mono text-[9px] sm:text-[10px] text-zinc-400 font-extrabold tracking-widest uppercase group-hover:text-zinc-200 transition-colors duration-300 truncate max-w-[200px] sm:max-w-[240px]">
                      {cert.issuer} // {cert.badgeText}
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs text-[#FF4B00] font-black tracking-wider border border-[#FF4B00]/20 bg-[#FF4B00]/5 px-2.5 py-0.5 rounded-full uppercase">
                      {cert.year}
                    </span>
                  </div>

                  {/* Middle Row: Curated high-res themed photo frame with integrated scalloped award seal */}
                  <div className="relative w-full h-[150px] sm:h-[185px] rounded-2xl overflow-hidden border border-zinc-800/50 bg-[#05060a] z-10 my-3 group-hover:border-zinc-700/50 transition-colors duration-500 shadow-md">
                    <img 
                      src={getAwardImage(cert.id)} 
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-35 group-hover:opacity-55 group-hover:scale-[1.04] transition-all duration-700 pointer-events-none"
                    />
                    {/* Dark gradient vignette over the image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/10 to-transparent" />
                    
                    {/* Embedded Symmetrical rotating award seal in the corner */}
                    <div className="absolute bottom-3 right-3 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                      {/* Rotating starburst outline */}
                      <svg 
                        className="absolute w-full h-full text-zinc-700/40 group-hover:text-[#FF4B00]/30 transition-colors duration-500 animate-[spin_40s_linear_infinite]" 
                        viewBox="0 0 100 100" 
                        fill="currentColor"
                      >
                        <path d={scallopedPath} />
                      </svg>
                      
                      {/* Fixed Inner seal body */}
                      <div className="absolute w-[82%] h-[82%] rounded-full border border-zinc-800/80 group-hover:border-[#FF4B00]/40 transition-colors duration-500 flex flex-col items-center justify-center bg-[#07080c]/95 shadow-lg z-10">
                        <BadgeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 group-hover:text-[#FF4B00] transition-colors duration-500 mb-0.5" />
                        <span className="font-mono text-[7px] sm:text-[8px] font-black text-zinc-500 group-hover:text-white tracking-[0.1em] uppercase select-none transition-colors duration-500">
                          {meta.tag}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Title, Description and share arrow */}
                  <div className="flex flex-col gap-2 sm:gap-2.5 relative z-10">
                    <div className="flex items-end justify-between gap-4">
                      {/* Text Details */}
                      <div className="flex flex-col gap-1 sm:gap-1.5 transition-transform duration-500 origin-bottom-left group-hover:scale-[1.01]">
                        <h3 className="font-serif text-base sm:text-lg font-normal text-zinc-100 leading-snug group-hover:text-white transition-colors duration-500 line-clamp-1">
                          {cert.title}
                        </h3>
                        <p className="font-sans text-[11px] sm:text-xs text-zinc-400 font-light leading-relaxed line-clamp-2 group-hover:text-zinc-200 transition-colors duration-300">
                          {cert.description}
                        </p>
                      </div>
                      
                      {/* Interactive diagonal arrow button */}
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-zinc-800/60 flex items-center justify-center text-zinc-500 shrink-0 group-hover:border-[#FF4B00]/50 group-hover:bg-[#FF4B00]/10 group-hover:text-[#FF4B00] transition-all duration-500 group-hover:rotate-45 shadow-sm">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                    </div>

                    {/* Meta stamp footer */}
                    <div className="border-t border-zinc-900/60 pt-3 mt-1 flex items-center justify-between font-mono text-[8px] sm:text-[9px] text-zinc-500 font-bold tracking-wider">
                      <span className="group-hover:text-zinc-300 transition-colors duration-300">
                        SECURE LOG // ID_0{idx+1}
                      </span>
                      <span className="text-emerald-500/80 tracking-widest font-black uppercase flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        VERIFIED_✓
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Minimal indicator tracking scroll progress below the track */}
        <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-48 h-[3px] bg-white/5 rounded-full overflow-hidden select-none pointer-events-none">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#FF4B00] via-[#FF4B00] to-blue-500 rounded-full animate-pulse"
            style={{ 
              scaleX: scrollYProgress,
              transformOrigin: "left"
            }}
          />
        </div>

      </div>
    </section>
  );
}
