import { Share2, Download, Loader2 } from 'lucide-react';

export default function ActionButtons({ disabled, isDownloading, onAction }) {
  return (
    <div className="w-full mt-2">
      <button 
        onClick={onAction}
        disabled={disabled || isDownloading}
        className="w-full py-4 px-6 rounded-full bg-white text-black font-black uppercase tracking-widest hover:bg-neutral-300 transition-all duration-300 disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-black flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:shadow-none"
      >
        {isDownloading ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          <div className="flex gap-2 items-center">
            <Download size={20} className="mb-[2px]" />
            <span className="mx-1">/</span>
            <Share2 size={20} className="mb-[2px]" />
          </div>
        )}
        <span>{isDownloading ? 'GENERATING...' : 'DOWNLOAD & SHARE'}</span>
      </button>
    </div>
  );
}
