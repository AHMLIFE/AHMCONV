export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Contact Us
        </h1>
        
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-gray-300 leading-relaxed max-w-2xl mx-auto">
          <p className="text-lg mb-8 text-center">
            If you have any questions, feedback, or issues, feel free to contact us:
          </p>
          
          <div className="bg-black/30 rounded-xl p-6 border border-white/5 flex flex-col items-center justify-center text-center space-y-4 mb-8">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-purple-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm mb-1">Email:</p>
              <a href="mailto:hari.95an@gmail.com" className="text-2xl font-medium text-white hover:text-purple-400 transition-colors">
                hari.95an@gmail.com
              </a>
            </div>
          </div>
          
          <p className="text-center text-gray-400 italic">
            We will try to respond as soon as possible.
          </p>
        </div>
      </div>
    </div>
  );
}
