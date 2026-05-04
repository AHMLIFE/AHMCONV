import ConverterTool from "../components/ConverterTool";

export default function Home() {



  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="w-full max-w-xl mx-auto relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-8 sm:p-12 rounded-2xl shadow-2xl flex flex-col items-center text-center">
          <div className="w-[140px] h-[140px] rounded-full overflow-hidden flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(147,51,234,0.6)] bg-transparent ring-2 ring-purple-500/20">
            <img 
              src="/logo.png" 
              alt="AHMCONV Logo" 
              className="w-full h-full object-cover" 
            />
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Fast. Clean. <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">No Limits.</span>
          </h1>
          <p className="text-gray-400 mb-8 max-w-md">
            Instantly convert YouTube videos to high-quality MP3 or MP4 formats. Secure, fast, and completely free.
          </p>

          <ConverterTool />
        </div>
      </div>
    </div>
  );
}
