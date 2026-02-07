"use client";

import React, { useState } from 'react';
import QRPreview from '@/components/QRPreview';
import ControlPanel from '@/components/ControlPanel';
import { FiGithub, FiGlobe, FiLinkedin, FiCoffee, FiCode } from "react-icons/fi";

export interface QRConfig {
  data: string;
  fgColor: string;
  fgColor2: string; // Gradient End Color
  bgColor: string;
  dotsType: 'square' | 'dots' | 'rounded' | 'classy' | 'classy-rounded' | 'extra-rounded';
  cornerType: 'square' | 'dot' | 'extra-rounded';
  cornerDotType: 'square' | 'dot';
  logoUrl: string;
  logoMode: 'center' | 'blend';
  logoSize: number;
  frame: 'none' | 'neon' | 'badge' | 'phone';
  frameText: string;
}

export default function Home() {
  // --- MAIN STATE ---
  const [config, setConfig] = useState<QRConfig>({
    data: "Welcome to QR Supremacy",
    fgColor: "#00FFFF", // Default Cyan
    fgColor2: "#FF00FF", // Default Magenta
    bgColor: "transparent",
    dotsType: "rounded",
    cornerType: "extra-rounded",
    cornerDotType: "dot",
    logoUrl: "",
    logoMode: "center",
    logoSize: 0.4,
    frame: "none",
    frameText: "SCAN ME"
  });

  return (
    <main className="flex min-h-screen flex-col items-center p-4 bg-black overflow-hidden relative">
      
      {/* --- CINEMATIC BACKGROUND GLOWS --- */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] opacity-40 animate-pulse-slow"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px] opacity-40 animate-pulse-slow delay-1000"></div>
      </div>

      <div className="w-full max-w-md flex flex-col gap-4 relative z-10 h-full flex-1 pb-10">
        
        {/* --- HEADER (YOUR BRANDING) --- */}
        <header className="text-center my-6 animate-in slide-in-from-top-5 duration-500">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
            QR Supremacy
          </h1>
          <div className="flex items-center justify-center gap-2 mt-2 opacity-80">
            <span className="text-gray-400 text-[10px] tracking-[0.2em] uppercase flex items-center gap-1">
              <FiCode className="text-blue-500" /> Built by ArgCoding
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
            <span className="text-cyan-400 text-[10px] font-mono border border-cyan-500/30 px-1 rounded bg-cyan-500/10">v1.0</span>
          </div>
        </header>

        {/* --- PREVIEW SECTION --- */}
        <QRPreview config={config} />

        {/* --- CONTROLS SECTION --- */}
        <ControlPanel config={config} setConfig={setConfig} />

        {/* --- FOOTER (YOUR PORTFOLIO AREA) --- */}
        <footer className="mt-8 pt-6 pb-4 border-t border-white/5 text-center space-y-4 animate-in slide-in-from-bottom-5 duration-700">
           
           <p className="text-gray-400 text-xs">
             Designed & Developed with <span className="text-red-500">❤️</span> by <br/>
             <span className="text-white font-semibold text-sm">ArgCoding</span>
           </p>
           
           {/* Social Links - REPLACE THESE LINKS WITH YOUR ACTUAL URLS */}
           <div className="flex justify-center gap-4">
              <a href="https://github.com/argtiwari/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all border border-white/5">
                <FiGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/anurag-tiwari-9a3185392/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full text-blue-400 hover:text-blue-300 hover:bg-white/10 hover:scale-110 transition-all border border-white/5">
                <FiLinkedin size={18} />
              </a>
              <a href="https://argcoding.vercel.app/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full text-green-400 hover:text-green-300 hover:bg-white/10 hover:scale-110 transition-all border border-white/5">
                <FiGlobe size={18} />
              </a>
           </div>

           {/* Hire Me / Support Button */}
           <div className="pt-2">
             <a href="mailto:argtiwary11@gmail.com" className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-xs font-bold text-white shadow-lg hover:shadow-blue-500/25 hover:scale-105 transition-all active:scale-95">
               <FiCoffee /> Hire Me for Projects
             </a>
           </div>
           
           <div className="text-[10px] text-gray-600 mt-4">
             © 2026 QR Supremacy. All rights reserved.
           </div>

        </footer>

      </div>
    </main>
  );
}