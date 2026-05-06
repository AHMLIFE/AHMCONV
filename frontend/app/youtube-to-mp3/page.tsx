export const metadata = {
    title: "YouTube to MP3 Converter Free | AHMCONV",
    description:
        "Convert YouTube videos to MP3 online for free using AHMCONV.",
};

export default function YoutubeToMp3Page() {
    return (
        <main className="min-h-screen bg-black text-white p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-6">
                    YouTube to MP3 Converter
                </h1>

                <p className="text-lg text-gray-300 mb-6">
                    Convert YouTube videos to MP3 online using AHMCONV.
                </p>

                <h2 className="text-2xl font-semibold mb-4">
                    How to use this tool
                </h2>

                <ol className="list-decimal pl-6 text-gray-300 space-y-2">
                    <li>Paste your YouTube video link.</li>
                    <li>Select MP3 format.</li>
                    <li>Choose audio quality.</li>
                    <li>Click Download.</li>
                </ol>
            </div>
        </main>
    );
}