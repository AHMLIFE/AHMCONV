export default function FAQ() {
  const faqs = [
    { q: "Q1. Is this service free?", a: "Yes, this tool is completely free for educational and personal use." },
    { q: "Q2. Do you store my files?", a: "No. We do not store any files. All data is processed temporarily." },
    { q: "Q3. Is it legal to use this tool?", a: "It depends on how you use it. Users must follow copyright laws and platform policies." },
    { q: "Q4. Why is my download not working?", a: "Some content may be restricted or blocked by the source platform." },
    { q: "Q5. Do I need to create an account?", a: "No, this tool works without signup." },
    { q: "Q6. Which formats are supported?", a: "MP3, MP4 and other common formats depending on availability." }
  ];

  return (
    <div className="min-h-screen pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Frequently Asked Questions (FAQ)
        </h1>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
