"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type MediaInfo = {
  title: string;
  thumbnail: string;
  type: "mp3" | "mp4";
};

export default function ConverterTool({ defaultUrl = "" }: { defaultUrl?: string }) {
  const [url, setUrl] = useState(defaultUrl);
  const [loading, setLoading] = useState<string | null>(null);
  const [fetchingInfo, setFetchingInfo] = useState<string | null>(null);
  const [mediaInfo, setMediaInfo] = useState<MediaInfo | null>(null);
  const [quality, setQuality] = useState("");
  const [success, setSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFetchInfo = async (type: "mp3" | "mp4") => {
    if (!url) return;
    setFetchingInfo(type);
    try {
      const API = "https://ahmconv.onrender.com";
      const res = await fetch(`${API}/api/info?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error("Failed to fetch info");
      const data = await res.json();
      setMediaInfo({ title: data.title, thumbnail: data.thumbnail, type });
      setQuality(type === "mp3" ? "192K" : "720");
    } catch (_err) {
      alert("Error fetching video info. Please check the URL.");
    } finally {
      setFetchingInfo(null);
    }
  };

  const handleDownload = async () => {
    if (!mediaInfo) return;
    setLoading(mediaInfo.type);
    
    try {
     const API = "https://ahmconv.onrender.com";
      const downloadUrl = `${API}/api/download?url=${encodeURIComponent(url)}&format=${mediaInfo.type}&quality=${quality}&title=${encodeURIComponent(mediaInfo.title)}`;
      
      const response = await fetch(downloadUrl);
      if (!response.ok) throw new Error("Download failed");
      
      const blob = await response.blob();
      const donwloadObjUrl = window.URL.createObjectURL(blob);
      
      let filename = `${mediaInfo.title.replace(/[^a-z0-9_ \-]/gi, '').trim() || 'download'}.${mediaInfo.type}`;
      const contentDisposition = response.headers.get("Content-Disposition");
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?([^"]+)"?/);
        if (match && match[1]) {
          filename = match[1];
        }
      }
      
      const a = document.createElement("a");
      a.href = donwloadObjUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(donwloadObjUrl);

      setSuccess(true);
      setUrl("");
      setMediaInfo(null);
      setQuality("");
      
      setTimeout(() => {
        setSuccess(false);
        router.push("/");
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.focus();
          }
        }, 100);
      }, 1500);
    } catch(_err) {
      alert("Error processing download. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      {success && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white/10 p-8 sm:p-10 rounded-3xl flex flex-col items-center border border-green-500/50 shadow-[0_0_50px_rgba(34,197,94,0.3)] animate-in fade-in zoom-in duration-300 mx-4 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-white text-2xl font-bold mb-3 tracking-wide">Download completed!</h2>
            <p className="text-gray-400 text-base">Redirecting to homepage...</p>
          </div>
        </div>
      )}
      {loading && !success && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-white/10 p-8 sm:p-10 rounded-3xl flex flex-col items-center border border-white/20 shadow-[0_0_50px_rgba(147,51,234,0.3)] animate-in fade-in zoom-in duration-300 mx-4 text-center">
            <div className="w-16 h-16 border-4 border-white/10 border-t-purple-500 rounded-full animate-spin mb-6" />
            <h2 className="text-white text-2xl font-bold mb-3 tracking-wide">Processing your file...</h2>
            <p className="text-gray-400 text-base">Please wait while we prepare your download</p>
          </div>
        </div>
      )}
      <div className="w-full max-w-xl relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
      <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-8 sm:p-12 rounded-2xl shadow-2xl flex flex-col items-center text-center">
        
        <div className="w-full relative mb-8">
          <input
            ref={inputRef}
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setMediaInfo(null);
            }}
            placeholder="Paste your video link here..."
            className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-lg"
          />
        </div>

        {!mediaInfo ? (
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <button
              onClick={() => handleFetchInfo("mp3")}
              disabled={fetchingInfo !== null || !url}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {fetchingInfo === "mp3" ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Download MP3"
              )}
            </button>
            
            <button
              onClick={() => handleFetchInfo("mp4")}
              disabled={fetchingInfo !== null || !url}
              className="flex-1 bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 text-white font-semibold py-4 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(8,145,178,0.3)] hover:shadow-[0_0_30px_rgba(8,145,178,0.5)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {fetchingInfo === "mp4" ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Download MP4"
              )}
            </button>
          </div>
        ) : (
          <div className="w-full bg-black/20 rounded-xl p-6 border border-white/10 flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <img src={mediaInfo.thumbnail} alt="Thumbnail" className="w-full max-w-[200px] h-auto rounded-lg shadow-lg mb-4" />
            <h3 className="text-white font-semibold text-lg mb-4 text-center line-clamp-2">{mediaInfo.title}</h3>
            
            <div className="w-full mb-6">
              <label className="block text-gray-400 text-sm mb-2 text-left">Select Quality ({mediaInfo.type.toUpperCase()})</label>
              <select 
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none [&>option]:bg-gray-800"
              >
                {mediaInfo.type === "mp3" ? (
                  <>
                    <option value="64K">64 kbps</option>
                    <option value="128K">128 kbps</option>
                    <option value="192K">192 kbps</option>
                    <option value="320K">320 kbps</option>
                  </>
                ) : (
                  <>
                    <option value="360">360p</option>
                    <option value="480">480p</option>
                    <option value="720">720p</option>
                    <option value="1080">1080p</option>
                  </>
                )}
              </select>
            </div>

            <div className="flex gap-4 w-full">
              <button 
                onClick={() => setMediaInfo(null)}
                className="w-1/3 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-4 rounded-xl transition-all"
              >
                Back
              </button>
              <button 
                onClick={handleDownload}
                disabled={loading !== null}
                className={`w-2/3 flex-1 bg-gradient-to-r ${mediaInfo.type === 'mp3' ? 'from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 shadow-[0_0_20px_rgba(147,51,234,0.3)]' : 'from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 shadow-[0_0_20px_rgba(8,145,178,0.3)]'} text-white font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2`}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : "Download Now"}
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 text-xs text-gray-500">
          By using our service you are accepting our <Link href="/terms" className="text-purple-400 hover:underline">Terms of Use</Link>.
        </p>
      </div>
    </div>
    </>
  );
}
