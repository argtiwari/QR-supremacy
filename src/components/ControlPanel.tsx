"use client";

import React, { useState, useEffect } from 'react';
import { 
  FiLink, FiDroplet, FiImage, FiUpload, FiDownload, FiCheckCircle, 
  FiLayout, FiType, FiWifi, FiUser, FiMail, FiGlobe 
} from "react-icons/fi"; 
import { motion, AnimatePresence } from "framer-motion";
import html2canvas from "html2canvas";
import { QRConfig } from '@/app/page';

interface ControlPanelProps {
  config: QRConfig;
  setConfig: React.Dispatch<React.SetStateAction<QRConfig>>;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ config, setConfig }) => {
  const [activeTab, setActiveTab] = useState('content');
  const [isDownloading, setIsDownloading] = useState(false);
  const [dataType, setDataType] = useState<'url' | 'wifi' | 'vcard' | 'email'>('url');
  
  const [wifi, setWifi] = useState({ ssid: '', password: '', encryption: 'WPA' });
  const [vcard, setVcard] = useState({ firstName: '', lastName: '', phone: '', email: '', org: '' });
  const [email, setEmail] = useState({ to: '', subject: '', body: '' });

  const updateConfig = (key: keyof QRConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    let formattedData = "";
    if (dataType === 'url') {
       return; 
    } else if (dataType === 'wifi') {
      formattedData = `WIFI:T:${wifi.encryption};S:${wifi.ssid};P:${wifi.password};;`;
    } else if (dataType === 'vcard') {
      formattedData = `BEGIN:VCARD\nVERSION:3.0\nN:${vcard.lastName};${vcard.firstName};;;\nFN:${vcard.firstName} ${vcard.lastName}\nORG:${vcard.org}\nTEL:${vcard.phone}\nEMAIL:${vcard.email}\nEND:VCARD`;
    } else if (dataType === 'email') {
      formattedData = `mailto:${email.to}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`;
    }
    updateConfig('data', formattedData);
  }, [wifi, vcard, email, dataType]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updateConfig('logoUrl', reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSmartDownload = async () => {
    setIsDownloading(true);
    const element = document.getElementById('qr-capture-area');
    if (element) {
      try {
        const canvas = await html2canvas(element, { backgroundColor: null, scale: 4, logging: false, useCORS: true });
        const link = document.createElement('a');
        link.download = `qr-supremacy-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) { console.error(err); }
    }
    setTimeout(() => setIsDownloading(false), 2000);
  };

  const tabContentVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  return (
    <section className="flex-1 glass-panel rounded-t-3xl p-6 mt-6 w-full flex flex-col shadow-2xl border-t border-white/20">
      <div className="flex justify-between bg-black/40 rounded-xl p-1 mb-6 backdrop-blur-md overflow-x-auto">
        {['content', 'style', 'logo', 'frames'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2 z-10 min-w-[80px]
              ${activeTab === tab ? 'text-white' : 'text-gray-500'}`}
          >
            {activeTab === tab && <motion.div layoutId="activeTab" className="absolute inset-0 bg-white/10 rounded-lg border border-white/10 shadow-lg" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
            <span className="relative z-10 flex items-center gap-2">
               {tab === 'frames' && <FiLayout />}
               {tab === 'logo' && <FiImage />}
               {tab === 'style' && <FiDroplet />}
               {tab === 'content' && <FiLink />}
               <span className="capitalize hidden sm:inline">{tab}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar min-h-[300px] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'content' && (
            <motion.div key="content" variants={tabContentVariant} initial="hidden" animate="visible" exit="exit" className="space-y-4">
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[
                  { id: 'url', icon: FiGlobe, label: 'URL' },
                  { id: 'wifi', icon: FiWifi, label: 'WiFi' },
                  { id: 'vcard', icon: FiUser, label: 'Contact' },
                  { id: 'email', icon: FiMail, label: 'Email' }
                ].map((type) => (
                   <button key={type.id} onClick={() => setDataType(type.id as any)} className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all border ${dataType === type.id ? 'bg-blue-600/20 border-blue-500 text-blue-400' : 'bg-white/5 border-white/5 text-gray-500 hover:bg-white/10'}`}>
                     <type.icon size={20} />
                     <span className="text-[10px] mt-1">{type.label}</span>
                   </button>
                ))}
              </div>
              {dataType === 'url' && (
                <div className="animate-in fade-in zoom-in duration-300">
                  <textarea value={config.data.startsWith('WIFI') || config.data.startsWith('BEGIN:VCARD') || config.data.startsWith('mailto') ? '' : config.data} onChange={(e) => updateConfig('data', e.target.value)} placeholder="https://example.com" rows={3} className="w-full p-4 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50 transition-all" />
                </div>
              )}
              {dataType === 'wifi' && (
                <div className="space-y-3 animate-in fade-in zoom-in duration-300">
                   <input type="text" placeholder="Network Name (SSID)" value={wifi.ssid} onChange={(e) => setWifi({...wifi, ssid: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   <input type="text" placeholder="Password" value={wifi.password} onChange={(e) => setWifi({...wifi, password: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   <select value={wifi.encryption} onChange={(e) => setWifi({...wifi, encryption: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50">
                     <option value="WPA">WPA/WPA2</option>
                     <option value="WEP">WEP</option>
                     <option value="nopass">No Password</option>
                   </select>
                </div>
              )}
              {dataType === 'vcard' && (
                <div className="space-y-3 animate-in fade-in zoom-in duration-300">
                   <div className="flex gap-2">
                     <input type="text" placeholder="First Name" value={vcard.firstName} onChange={(e) => setVcard({...vcard, firstName: e.target.value})} className="flex-1 p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                     <input type="text" placeholder="Last Name" value={vcard.lastName} onChange={(e) => setVcard({...vcard, lastName: e.target.value})} className="flex-1 p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   </div>
                   <input type="tel" placeholder="Mobile Number" value={vcard.phone} onChange={(e) => setVcard({...vcard, phone: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   <input type="email" placeholder="Email" value={vcard.email} onChange={(e) => setVcard({...vcard, email: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   <input type="text" placeholder="Company / Organization" value={vcard.org} onChange={(e) => setVcard({...vcard, org: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                </div>
              )}
              {dataType === 'email' && (
                <div className="space-y-3 animate-in fade-in zoom-in duration-300">
                   <input type="email" placeholder="To: recipient@example.com" value={email.to} onChange={(e) => setEmail({...email, to: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   <input type="text" placeholder="Subject" value={email.subject} onChange={(e) => setEmail({...email, subject: e.target.value})} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                   <textarea placeholder="Message Body..." value={email.body} onChange={(e) => setEmail({...email, body: e.target.value})} rows={3} className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500/50" />
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'style' && (
            <motion.div key="style" variants={tabContentVariant} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Gradient Colors</label>
                <div className="flex items-center gap-4 bg-black/20 p-3 rounded-xl border border-white/5">
                  <input type="color" value={config.fgColor} onChange={(e) => updateConfig('fgColor', e.target.value)} className="w-10 h-10 rounded-full" />
                  <div className="h-[2px] w-10 bg-gray-600 rounded-full"></div>
                  <input type="color" value={config.fgColor2} onChange={(e) => updateConfig('fgColor2', e.target.value)} className="w-10 h-10 rounded-full" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Pattern Shape</label>
                <div className="grid grid-cols-3 gap-2">
                  {['square', 'dots', 'rounded', 'classy', 'classy-rounded', 'extra-rounded'].map((shape) => (
                    <button key={shape} onClick={() => updateConfig('dotsType', shape as any)} className={`py-2 px-1 text-[10px] rounded-lg border transition-all ${config.dotsType === shape ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                      {shape.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'logo' && (
            <motion.div key="logo" variants={tabContentVariant} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div className="relative group cursor-pointer">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                <div className="w-full border-2 border-dashed border-gray-600 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 group-hover:border-blue-500 bg-black/20">
                  <FiUpload className="text-3xl mb-2" />
                  <span className="text-sm">Upload Logo</span>
                </div>
              </div>
              {config.logoUrl && (
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 mt-4 space-y-4">
                   <div className="flex justify-between items-center">
                      <div className="flex bg-black/40 p-1 rounded-lg">
                        <button onClick={() => updateConfig('logoMode', 'center')} className={`px-3 py-1 text-xs rounded-md transition-all ${config.logoMode === 'center' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}>Center</button>
                        <button onClick={() => updateConfig('logoMode', 'blend')} className={`px-3 py-1 text-xs rounded-md transition-all ${config.logoMode === 'blend' ? 'bg-purple-600 text-white' : 'text-gray-400'}`}>Blend</button>
                      </div>
                      <button onClick={() => updateConfig('logoUrl', '')} className="text-red-400 text-xs hover:underline">Remove</button>
                   </div>
                   {config.logoMode === 'center' && (
                     <div className="animate-in fade-in slide-in-from-bottom-2 pt-2">
                        <div className="flex justify-between text-xs text-gray-400 mb-2">
                          <span>Logo Size</span>
                          <span>{Math.round(config.logoSize * 100)}%</span>
                        </div>
                        <input type="range" min="0.2" max="0.6" step="0.05" value={config.logoSize} onChange={(e) => updateConfig('logoSize', parseFloat(e.target.value))} className="w-full h-2 bg-black/40 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                     </div>
                   )}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'frames' && (
            <motion.div key="frames" variants={tabContentVariant} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div>
                 <label className="block text-sm text-gray-400 mb-2">Choose Frame Style</label>
                 <div className="grid grid-cols-2 gap-3">
                    {['none', 'neon', 'badge', 'phone'].map((style) => (
                      <button key={style} onClick={() => updateConfig('frame', style as any)} className={`p-3 rounded-xl border flex flex-col items-center gap-2 capitalize ${config.frame === style ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                         <span className="text-xs">{style}</span>
                      </button>
                    ))}
                 </div>
              </div>
              {config.frame !== 'none' && (
                <div className="animate-in fade-in slide-in-from-bottom-2">
                   <label className="block text-sm text-gray-400 mb-2">Frame Text</label>
                   <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl p-3 focus-within:border-blue-500/50">
                      <FiType className="text-gray-400" />
                      <input type="text" value={config.frameText} onChange={(e) => updateConfig('frameText', e.target.value)} placeholder="SCAN ME" maxLength={20} className="bg-transparent border-none focus:outline-none text-white w-full text-sm" />
                   </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.button whileTap={{ scale: 0.95 }} onClick={handleSmartDownload} disabled={isDownloading} className={`w-full py-4 rounded-xl mt-6 flex items-center justify-center gap-2 shadow-lg font-semibold transition-all ${isDownloading ? 'bg-green-600' : 'glass-button'}`}>
        {isDownloading ? <><FiCheckCircle className="animate-bounce" /> Saving...</> : <><FiDownload /> Download 4K PNG</>}
      </motion.button>
    </section>
  );
};

export default ControlPanel;