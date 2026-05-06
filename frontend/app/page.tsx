import ConverterTool from "../components/ConverterTool";
import Link from "next/link";
import SchemaMarkup from "../components/seo/SchemaMarkup";
import { generateFaqSchema } from "../lib/seo/utils";

const faqs = [
  {
    q: "How to convert YouTube to MP3 for free?",
    a: "Simply paste your YouTube video URL into our converter, select MP3 format, choose your desired quality, and click Download. It's completely free and instant."
  },
  {
    q: "Is it safe to use AHMCONV?",
    a: "Yes, AHMCONV is 100% safe. We do not require any software installation or registration, and we do not store your downloaded files on our servers."
  },
  {
    q: "Can I download videos on my mobile phone?",
    a: "Absolutely! Our platform is fully responsive and works perfectly on iOS, Android, tablets, and desktop computers without any app installation."
  }
];

export default function Home() {
  const schemas = [generateFaqSchema(faqs)];

  return (
    <>
      <SchemaMarkup schemas={schemas} />
      <div className="min-h-screen pt-24 pb-16 px-4">
        
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <div className="w-[120px] h-[120px] mx-auto rounded-full overflow-hidden flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(147,51,234,0.6)] ring-2 ring-purple-500/20">
            <img src="/logo.png" alt="AHMCONV Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Fastest YouTube to MP3 & MP4 <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Converter</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Instantly download and convert YouTube videos to high-quality audio (MP3 320kbps) and video (MP4 1080p). Completely free, secure, and no limits.
          </p>
        </section>

        {/* Converter Tool */}
        <div className="w-full max-w-2xl mx-auto relative group mb-24">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-8 sm:p-10 rounded-2xl shadow-2xl">
            <ConverterTool />
          </div>
        </div>

        {/* Trust Section */}
        <section className="max-w-5xl mx-auto text-center mb-24">
          <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-8">Trusted by thousands of users worldwide</p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Placeholders for trust logos */}
             <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-white/20"></div><span className="font-bold text-xl">TechRadar</span></div>
             <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-white/20"></div><span className="font-bold text-xl">PCMag</span></div>
             <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-white/20"></div><span className="font-bold text-xl">Lifehacker</span></div>
          </div>
        </section>

        {/* Features Cards */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-24">
          {[
            { title: "High Quality MP3", desc: "Download music in crystal clear 320kbps format. The best audio quality available online." },
            { title: "Fast & Unlimited", desc: "No download limits or speed throttling. Convert as many videos as you want instantly." },
            { title: "Secure & Private", desc: "No registration required. We don't save your data or track your conversion history." },
          ].map((feature, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-purple-500/50 transition-all hover:bg-white/10">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </section>

        {/* FAQs */}
        <section className="max-w-3xl mx-auto mb-24">
          <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-black/40 border border-white/10 p-6 rounded-xl hover:border-cyan-500/30 transition-colors">
                <h3 className="text-lg font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Links for SEO */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8">Popular Tools</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { title: "YouTube to MP3", slug: "youtube-to-mp3" },
              { title: "YouTube to MP4", slug: "youtube-to-mp4" },
              { title: "Video Converter", slug: "online-media-converter" },
              { title: "Instagram Reels Downloader", slug: "instagram-reels-downloader" },
              { title: "TikTok Downloader", slug: "tiktok-video-downloader" },
              { title: "Facebook Video Downloader", slug: "facebook-video-downloader" },
            ].map((link, i) => (
              <Link 
                key={i} 
                href={`/${link.slug}`}
                className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
