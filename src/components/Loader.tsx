import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [logIndex, setLogIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const logs = [
    "INITIALIZING CORES...",
    "CONNECTING TO VIT_CHENNAI ARCHIVES...",
    "LOADING CGPA_METRIC [9.59]... OK",
    "DEPLOING DEEP_LEARNING CORE [YOLOv8]...",
    "BOOTING RAG SEARCH (FAISS INDEXER)... OK",
    "VERIFYING INSIDER_THREAT SHIELD [98.7% ACC]...",
    "SECURING OAUTH PIPELINES...",
    "FETCHING SHREYASH GAUTAM // PORTFOLIO..."
  ];

  useEffect(() => {
    // Progress increment
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 25);

    // Fast terminal log cycles
    const logInterval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev < logs.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 300);

    // Trigger complete callback when progress is 100%
    const timeout = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  // Generate unique barcode widths to make it look premium and real
  const barcodeBars = [
    3, 1, 4, 2, 1, 3, 1, 5, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 2, 4, 1, 2, 5, 1, 3
  ];

  return (
    <motion.div
      className="fixed inset-0 bg-[#030712] z-50 flex flex-col items-center justify-center tech-dot-grid overflow-hidden select-none"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 1.05,
        filter: "blur(8px)",
        transition: { duration: 0.6, ease: "easeInOut" } 
      }}
    >
      {/* Corner engineering marks for the structural look */}
      <div className="absolute top-6 left-6 font-mono text-[9px] text-gray-700 tracking-widest">+ SYSTEM_BOOT</div>
      <div className="absolute top-6 right-6 font-mono text-[9px] text-gray-700 tracking-widest">STABLE_V1.0.1 // (76)</div>
      <div className="absolute bottom-6 left-6 font-mono text-[9px] text-gray-700 tracking-widest">+ SHREYASH_GAUTAM</div>
      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-gray-700 tracking-widest">PORT_3000 // IN</div>

      <div className="relative flex flex-col items-center">
        {/* Glowing visual backdrop */}
        <div className="absolute w-64 h-64 bg-[#FF4B00]/10 rounded-full blur-3xl -z-10 animate-pulse" />

        {/* Animated Barcode Box */}
        <div className="relative mb-8 px-8 py-6 bg-gray-950/80 border border-white/5 rounded-xl backdrop-blur-md flex flex-col items-center">
          
          {/* Laser Scanner Line Overlay */}
          <motion.div 
            className="absolute left-0 right-0 h-[2px] bg-[#FF4B00] shadow-[0_0_12px_#FF4B00] z-20 pointer-events-none"
            initial={{ top: "10%" }}
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />

          {/* Barcode Lines Container with scale animation */}
          <div className="flex items-end h-16 gap-[1.5px] px-6 py-2 relative">
            {barcodeBars.map((width, idx) => (
              <motion.div
                key={idx}
                className="bg-[#FF4B00] rounded-t-sm"
                style={{ width: `${width}px` }}
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ 
                  duration: 0.8, 
                  delay: idx * 0.02, 
                  ease: "easeOut" 
                }}
              />
            ))}
          </div>

          {/* Barcode Text & (76) Badge precisely matching the screenshots */}
          <div className="flex items-center gap-3 mt-4">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#FF4B00] font-bold">
              S. GAUTAM
            </span>
            <span className="font-mono text-[9px] text-gray-500 font-semibold bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
              (76)
            </span>
          </div>

          {/* Percentage Counter */}
          <div className="mt-4 flex items-baseline gap-1 font-mono">
            <span className="text-xs text-gray-400">LOADING</span>
            <span className="text-lg font-bold text-white tracking-wider">
              {progress}%
            </span>
          </div>
        </div>

        {/* Live fast scrolling terminal simulation */}
        <div className="h-10 flex flex-col items-center justify-center font-mono">
          <AnimatePresence mode="wait">
            <motion.p
              key={logIndex}
              className="text-[10px] tracking-wider text-[#FF4B00]/80 font-semibold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              &gt;&gt;&nbsp;{logs[logIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Visual engineering line indicator */}
        <div className="w-48 h-[1px] bg-white/5 mt-2 relative overflow-hidden">
          <motion.div 
            className="absolute left-0 top-0 bottom-0 bg-[#FF4B00]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
