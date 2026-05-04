export default function Privacy() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Privacy Policy
        </h1>
        
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-8 text-gray-300 leading-relaxed">
          <p className="text-lg text-white font-medium">Your privacy is important to us.</p>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-white mb-2">1. Data Collection</h2>
              <p>We do not collect personal data unless voluntarily provided.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">2. Cookies</h2>
              <p>We may use basic cookies to improve user experience.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">3. Third-Party Services</h2>
              <p>We may use analytics or ads in the future. These services may collect anonymized data.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">4. File Handling</h2>
              <p>We do not store or keep any files. All conversions are temporary.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">5. Security</h2>
              <p>We take reasonable measures to protect user data.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">6. Consent</h2>
              <p>By using our website, you consent to this privacy policy.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
