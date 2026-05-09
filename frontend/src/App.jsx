import { useState, useEffect } from 'react';
import InputArea from './components/InputArea';
import ColorPicker, { COLORS } from './components/ColorPicker';
import QRCodeDisplay from './components/QRCodeDisplay';
import ActionButtons from './components/ActionButtons';

function App() {
  const [mode, setMode] = useState('URL');
  const [textInput, setTextInput] = useState('');
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [fileName, setFileName] = useState('');
  
  const [qrData, setQrData] = useState('');
  const [debouncedUrl, setDebouncedUrl] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState('');

  // Calculate the raw QR code data based on mode
  useEffect(() => {
    if (mode === 'WiFi') {
      if (ssid) {
        setQrData(`WIFI:T:WPA;S:${ssid};P:${password};;`);
      } else {
        setQrData('');
      }
    } else {
      setQrData(textInput);
    }
  }, [mode, textInput, ssid, password]);

  // Debounce the backend URL generation by 300ms
  useEffect(() => {
    const handler = setTimeout(() => {
      if (!qrData) {
        setDebouncedUrl('');
        return;
      }
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const url = new URL(`${baseUrl}/generate`);
      url.searchParams.append('data', qrData);
      url.searchParams.append('color', selectedColor);
      setDebouncedUrl(url.toString());
    }, 300);

    return () => clearTimeout(handler);
  }, [qrData, selectedColor]);

  const handleDownloadAndShare = async () => {
    if (!debouncedUrl) return;
    setIsDownloading(true);
    setError('');

    try {
      const response = await fetch(debouncedUrl);
      if (!response.ok) {
        throw new Error('Failed to generate high-res QR from backend');
      }
      
      const blob = await response.blob();
      
      // Attempt to Share first if supported
      const finalFileName = fileName.trim() ? `${fileName.trim()}.png` : 'Draw-It-Code.png';

      if (navigator.share) {
        try {
          const file = new File([blob], finalFileName, { type: blob.type });
          await navigator.share({
            title: 'My QR Code',
            text: 'Check out this QR code I generated with Draw It!',
            files: [file],
          });
        } catch (shareErr) {
          console.error('Share failed, falling back to download:', shareErr);
          triggerDownload(blob);
        }
      } else {
        // Fallback to Download
        triggerDownload(blob);
      }
    } catch (err) {
      console.error('Backend Action Error:', err);
      setError('Backend unreachable. Ensure FastAPI is running.');
    } finally {
      setIsDownloading(false);
    }
  };

  const triggerDownload = (blob) => {
    const finalFileName = fileName.trim() ? `${fileName.trim()}.png` : 'Draw-It-Code.png';
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = finalFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden bg-[#0a0a0a] text-white font-sans">
      
      {/* Background Glow */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none rounded-full blur-3xl z-0"></div>

      {/* Ultra-rounded Glassmorphism Card */}
      <div className="relative z-10 w-full max-w-[420px] backdrop-blur-xl bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center transition-all duration-500 hover:border-white/20">
        
        {/* Logo */}
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter bg-gradient-to-br from-white to-neutral-600 text-transparent bg-clip-text mb-8 select-none drop-shadow-md">
          Draw It
        </h1>

        <InputArea 
          mode={mode}
          setMode={setMode}
          textInput={textInput}
          setTextInput={setTextInput}
          ssid={ssid}
          setSsid={setSsid}
          password={password}
          setPassword={setPassword}
          fileName={fileName}
          setFileName={setFileName}
        />

        <QRCodeDisplay 
          value={qrData} 
          color={selectedColor} 
          error={error} 
        />

        <ColorPicker 
          selectedColor={selectedColor} 
          onColorSelect={setSelectedColor} 
        />

        <ActionButtons 
          disabled={!qrData}
          isDownloading={isDownloading}
          onAction={handleDownloadAndShare}
        />

      </div>
    </div>
  );
}

export default App;
