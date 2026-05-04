export default function Terms() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Terms of Service
        </h1>
        
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-8 text-gray-300 leading-relaxed">
          <p className="text-lg text-white font-medium">
            Welcome to our platform. By accessing or using this website, you agree to comply with the following terms and conditions.
          </p>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-white mb-2">1. Use of Service</h2>
              <p>This website is provided for educational and personal use only. Users must ensure that they have the legal right to access, download, or convert any content.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">2. Prohibited Use</h2>
              <p className="mb-2">You agree NOT to use this service for:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Downloading copyrighted content without permission</li>
                <li>Redistributing or selling downloaded media</li>
                <li>Any illegal or unauthorized activity</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">3. No Storage Policy</h2>
              <p>We do not store any media files on our servers. All processing is temporary and automatically deleted after conversion.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">4. Third-Party Content</h2>
              <p>We are not affiliated with YouTube or any other media platform. Users are responsible for complying with their terms.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">5. Limitation of Liability</h2>
              <p>We are not responsible for how users utilize this tool. Use at your own risk.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">6. Changes to Terms</h2>
              <p>We may update these terms at any time without prior notice.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
