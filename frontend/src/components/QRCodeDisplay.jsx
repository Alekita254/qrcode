import { QRCodeSVG } from 'qrcode.react';

export default function QRCodeDisplay({ value, color, error }) {
  return (
    <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center group perspective-1000 mb-8">
      {/* Pulsing Green Glow behind QR */}
      <div 
        className="absolute inset-0 blur-[80px] rounded-full transition-opacity duration-700 animate-pulse"
        style={{ backgroundColor: `${color}50` }} 
      ></div>
      
      {/* QR Code Container */}
      <div className="relative z-10 w-full h-full flex items-center justify-center bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm shadow-xl overflow-hidden p-6 transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 group-hover:border-white/20 group-hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)]">
        {value ? (
          <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 ease-out w-full h-full drop-shadow-2xl flex items-center justify-center p-2 bg-white rounded-xl">
            <QRCodeSVG 
              value={value} 
              size={200}
              fgColor={color}
              bgColor="#FFFFFF"
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        ) : error ? (
          <div className="text-red-400 text-xs text-center px-4 uppercase tracking-widest font-semibold">{error}</div>
        ) : (
          <div className="text-white/20 uppercase tracking-widest text-xs font-semibold flex flex-col items-center gap-2">
            <span className="text-2xl opacity-50">✨</span>
            WAITING FOR INPUT
          </div>
        )}
      </div>
    </div>
  );
}
