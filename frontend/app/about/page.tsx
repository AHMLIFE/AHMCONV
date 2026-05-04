export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          About Us
        </h1>
        
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6 text-gray-300 leading-relaxed">
          <p className="text-lg">
            This platform is an educational project designed to demonstrate media conversion technology using modern web tools like Node.js and FFmpeg.
          </p>
          
          <div>
            <p className="mb-2 font-medium text-white">Our goal is to help developers understand:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Media streaming</li>
              <li>File conversion systems</li>
              <li>Backend API handling</li>
            </ul>
          </div>
          
          <div className="pt-4 border-t border-white/10 space-y-4">
            <p>
              We do not host or store any copyrighted content.
            </p>
            <p>
              All processing happens in real-time for demonstration purposes only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
