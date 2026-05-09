import { Link2, Wifi, Type, FileText } from 'lucide-react';

export default function InputArea({ mode, setMode, textInput, setTextInput, ssid, setSsid, password, setPassword, fileName, setFileName }) {
  const modes = [
    { id: 'URL', icon: Link2 },
    { id: 'Text', icon: Type },
    { id: 'WiFi', icon: Wifi }
  ];

  return (
    <div className="w-full mb-8 flex flex-col items-center">
      
      {/* Mode Selector */}
      <div className="flex bg-black/40 p-1 rounded-full border border-white/10 mb-6 relative">
        {modes.map((m) => {
          const Icon = m.icon;
          const isActive = mode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`relative flex items-center justify-center gap-2 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                isActive ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-white/10 border border-white/20 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]"></div>
              )}
              <Icon size={16} className="relative z-10" />
              <span className="relative z-10">{m.id}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Inputs */}
      {mode === 'WiFi' ? (
        <div className="w-full flex flex-col gap-4">
          <div className="w-full relative group">
            <input
              type="text"
              value={ssid}
              onChange={(e) => setSsid(e.target.value)}
              placeholder="NETWORK NAME (SSID)"
              className="w-full bg-transparent border-b-2 border-white/10 focus:border-white outline-none text-center text-lg py-3 transition-all duration-300 placeholder:text-white/20 placeholder:tracking-widest placeholder:text-sm font-medium focus:shadow-[0_4px_20px_-10px_rgba(255,255,255,0.2)]"
            />
          </div>
          <div className="w-full relative group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="PASSWORD"
              className="w-full bg-transparent border-b-2 border-white/10 focus:border-white outline-none text-center text-lg py-3 transition-all duration-300 placeholder:text-white/20 placeholder:tracking-widest placeholder:text-sm font-medium focus:shadow-[0_4px_20px_-10px_rgba(255,255,255,0.2)]"
            />
          </div>
        </div>
      ) : (
        <div className="w-full relative group">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={`ENTER ${mode.toUpperCase()}`}
            className="w-full bg-transparent border-b-2 border-white/10 focus:border-white outline-none text-center text-lg md:text-xl py-3 transition-all duration-300 placeholder:text-white/20 placeholder:tracking-widest placeholder:text-sm font-medium focus:shadow-[0_4px_20px_-10px_rgba(255,255,255,0.2)]"
          />
        </div>
      )}

      {/* File Name Input */}
      <div className="w-full relative group mt-6">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-white transition-colors duration-300">
          <FileText size={16} />
        </div>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="QR CODE NAME (OPTIONAL)"
          className="w-full bg-black/20 border border-white/5 rounded-xl focus:border-white/50 outline-none text-center text-sm py-3 pl-10 pr-4 transition-all duration-300 placeholder:text-white/20 placeholder:tracking-widest placeholder:text-xs font-medium focus:bg-black/40 focus:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        />
      </div>
    </div>
  );
}
