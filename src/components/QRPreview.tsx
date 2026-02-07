"use client";

import React, { useEffect, useRef } from 'react';
import { QRConfig } from '@/app/page';
import QRCodeStyling, { DotType, CornerSquareType, CornerDotType } from 'qr-code-styling';

interface QRPreviewProps {
  config: QRConfig;
}

const QRPreview: React.FC<QRPreviewProps> = ({ config }) => {
  const ref = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: 250,
      height: 250,
      type: 'svg',
      image: config.logoMode === 'center' ? config.logoUrl : '',
      dotsOptions: {
        color: config.fgColor,
        type: config.dotsType as DotType,
        gradient: { type: 'linear', rotation: 45, colorStops: [{ offset: 0, color: config.fgColor }, { offset: 1, color: config.fgColor2 }] }
      },
      cornersSquareOptions: { type: config.cornerType as CornerSquareType, color: config.fgColor },
      cornersDotOptions: { type: config.cornerDotType as CornerDotType, color: config.fgColor },
      backgroundOptions: { color: 'transparent' },
      imageOptions: { 
        crossOrigin: 'anonymous', 
        margin: 5,
        imageSize: config.logoSize
      }
    });

    if (ref.current) {
      qrCode.current.append(ref.current);
    }
  }, []);

  useEffect(() => {
    if (qrCode.current && ref.current) {
      if (ref.current.innerHTML === "") {
        qrCode.current.append(ref.current);
      }

      qrCode.current.update({
        data: config.data,
        image: config.logoMode === 'center' ? config.logoUrl : undefined,
        dotsOptions: {
          type: config.dotsType as DotType,
          gradient: { type: 'linear', rotation: 45, colorStops: [{ offset: 0, color: config.fgColor }, { offset: 1, color: config.fgColor2 }] }
        },
        cornersSquareOptions: { type: config.cornerType as CornerSquareType, color: config.fgColor },
        cornersDotOptions: { type: config.cornerDotType as CornerDotType, color: config.fgColor },
        imageOptions: {
          imageSize: config.logoSize
        }
      });
    }
  }, [config]);

  const renderFrame = (content: React.ReactNode) => {
    if (config.frame === 'neon') {
      return (
        <div className="p-5 rounded-xl border-4 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.6)] bg-black/90 flex flex-col items-center gap-4">
          <div className="text-cyan-400 font-bold tracking-[0.2em] text-sm animate-pulse uppercase">{config.frameText}</div>
          {content}
        </div>
      );
    }
    if (config.frame === 'badge') {
      return (
        <div className="p-4 pb-2 bg-white rounded-xl shadow-2xl flex flex-col items-center gap-1">
          {content}
          <div className="bg-black text-white px-6 py-1 rounded-full font-bold text-lg mt-[-15px] relative z-20 border-4 border-white shadow-lg">
            {config.frameText}
          </div>
        </div>
      );
    }
    if (config.frame === 'phone') {
      return (
        <div className="p-3 bg-gray-900 rounded-[2.5rem] border-[6px] border-gray-700 shadow-2xl flex flex-col items-center relative">
          <div className="w-20 h-5 bg-black rounded-b-xl absolute top-0 z-20"></div>
          <div className="mt-8 mb-4 relative z-10">{content}</div>
          <div className="text-gray-600 text-[10px] font-mono tracking-widest uppercase">{config.frameText}</div>
        </div>
      );
    }
    return <div className="p-2">{content}</div>;
  };

  return (
    <section className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center w-full relative overflow-hidden group min-h-[400px]">
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-pink-500/10 blur-xl"></div>
      
      <div id="qr-capture-area" className="relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
         {renderFrame(
            <div className="relative flex items-center justify-center">
              {config.logoMode === 'blend' && config.logoUrl && (
                <div className="absolute inset-0 z-0 rounded-lg overflow-hidden">
                    <img src={config.logoUrl} className="w-full h-full object-cover opacity-60" alt="bg" />
                </div>
              )}
              <div ref={ref} className="relative z-10" />
            </div>
         )}
      </div>
    </section>
  );
};

export default QRPreview;