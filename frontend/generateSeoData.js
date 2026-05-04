const fs = require('fs');

const keywordsRaw = `
video to mp3
convert video to mp3
mp4 to mp3
audio converter online
video to audio converter
free mp3 converter
online mp3 converter
youtube audio converter
download mp3 from video
video to mp3 online
convert video to mp3 online free
free video to mp3 converter no signup
fast mp3 converter online
high quality mp3 converter 320kbps
convert video to audio online free
download audio from video online
mp4 to mp3 converter free online
video to mp3 converter without software
best free audio converter tool
convert video to mp3 instantly
download mp3 online free
convert video to mp3 fast
free audio download tool
mp3 downloader online tool
convert video file to mp3
download high quality mp3
video audio extractor online
free video converter tool
audio extractor from video
mp3 download without signup
convert video to mp3 android
video to mp3 iphone online
audio converter mobile free
convert video to mp3 on phone
mp3 converter for android online
download audio on iphone without app
mobile video converter online
mp3 converter no app needed
video to mp3 without installing app
free converter mobile browser
convert video to mp3 windows online
mac video to mp3 converter
online converter for pc free
video to audio converter for laptop
browser based mp3 converter
no install video converter tool
web based audio converter
online media converter tool
file converter online free
instant mp3 conversion website
fastest video to mp3 converter
high quality audio converter
convert video to 320kbps mp3
hd video to audio converter
quick mp3 conversion tool
ultra fast converter online
best quality mp3 downloader
lossless audio converter online
premium mp3 converter free
fast download audio converter
how to convert video to mp3
best video to mp3 converter online
is online mp3 converter safe
how to download audio from video
convert video to audio step by step
free tools to convert video to mp3
how to extract audio from video
video to mp3 without software guide
top online audio converters 2026
how mp3 converter works
best alternative to video converter
free audio converter websites
top mp3 converter tools online
best video to audio tools free
compare mp3 converter websites
fastest audio converter online tools
free vs paid audio converter
best tools for mp3 conversion
online converter tools list
audio converter websites 2026
convert any video to mp3 online free no signup
fast video to mp3 converter high quality 320kbps
free online audio extractor from video file
convert video to mp3 without downloading software
best free mp3 converter online for mobile users
download mp3 from video instantly online tool
high quality mp3 converter without registration
convert video to audio fast and secure online
free browser based video to mp3 converter tool
no signup fast video audio converter website
youtube to mp3
youtube to mp4
youtube converter
youtube video to mp3
youtube video downloader
youtube audio converter
youtube mp3 converter
youtube video converter
convert youtube to mp3
youtube download mp3
convert youtube video to mp3 online free
youtube to mp3 converter no signup
fast youtube mp3 converter online
download youtube audio high quality
youtube video to mp3 320kbps
convert youtube video to audio free
youtube to mp3 without software
free youtube converter online tool
youtube to mp3 fast download
youtube audio extractor online
youtube to mp3 android
youtube to mp3 iphone online
download youtube audio on mobile
youtube converter for android browser
youtube to mp3 without app mobile
youtube mp3 downloader iphone free
mobile youtube audio converter online
youtube download audio android free
youtube converter no app required
youtube to mp3 mobile browser tool
youtube to mp3 converter for pc
youtube to mp3 mac online
youtube downloader for windows browser
youtube converter online no install
youtube mp3 tool web based
youtube video converter for laptop
youtube audio downloader browser tool
youtube converter online free pc
youtube mp3 without software windows
youtube converter web tool
fast youtube to mp3 converter
high quality youtube mp3 320kbps
hd youtube to mp4 converter
quick youtube audio download tool
best youtube converter fast
youtube mp3 high bitrate converter
fastest youtube video converter
premium youtube mp3 converter free
youtube hd video download online
youtube fast download tool
how to convert youtube video to mp3
best youtube to mp3 converter 2026
is youtube to mp3 legal
how to download youtube audio
youtube video to mp3 step by step
free youtube converter tools list
youtube audio download guide
convert youtube video without software
top youtube converter websites
youtube mp3 converter safe or not
best youtube to mp3 converter sites
youtube converter alternative free
top youtube downloader tools
compare youtube mp3 converters
best youtube video downloader 2026
free youtube audio tools list
youtube converter vs downloader
fastest youtube converter tools
youtube downloader websites list
best youtube converter online free
convert youtube video to mp3 online free no signup
fast youtube to mp3 converter high quality 320kbps
download youtube audio instantly online tool free
youtube to mp3 without downloading any software
best free youtube converter online for mobile users
high quality youtube mp3 converter without login
convert youtube video to audio fast and secure online
youtube mp3 converter no signup fast download tool
free browser based youtube video to mp3 converter
youtube to mp3 online tool fast and easy
`;

const keywords = [...new Set(keywordsRaw.split('\n').map(k => k.trim()).filter(k => k.length > 0))];

const titleTemplates = [
  "Best {kw} in 2026 - Fast & Free",
  "Free {kw} - No Signup Required",
  "{kw} | High Quality 320kbps Download",
  "Instant {kw} - Convert Audio in Seconds",
  "Top Rated {kw} - Secure & Privacy Focused",
  "How to Use {kw} Fast and Securely",
];

const descTemplates = [
  "Looking for {kw}? Use our free online tool to convert video files to MP3 instantly without any software installation or signups.",
  "Get the fastest {kw}. Convert and download high-quality audio directly to your device with our secure, real-time platform.",
  "Discover the best {kw}. Educational purposes only. No historical data tracking, total privacy, and high-quality 320kbps mp3 conversion.",
  "Enjoy seamless {kw} on mobile or PC. Free, web-based tool with instant download availability. Try it today for free!",
];

const p1Templates = [
  "Welcome to the ultimate solution for **{kw}**. In today's highly digital world, having a reliable and fast media tool is vital. Whether you're saving educational lectures, archiving important presentations, or simply wanting to keep audio on the go, our platform provides instant conversion without any hassle.",
  "Are you searching for **{kw}**? You're in the right place. Our web-based media conversion tech is built entirely for speed and efficiency. By utilizing cutting-edge streaming processes, we allow you to instantly format media right from your browser.",
  "Using a **{kw}** shouldn't be complicated. That's why we've streamlined the entire process. Forget installing clunky software or giving away your email address in sign-up forms. With our tool, conversions happen instantly and securely."
];

const p2Templates = [
  "We strictly prioritize user privacy. For your safety, we enforce a strict **no storage policy**. When you use our tool for **{kw}**, there are no lingering files left on our servers. It operates exclusively in real-time, delivering the final audio or video file straight to your device.",
  "We understand the importance of quality. That's why our system supports high-quality extracting, allowing 320kbps MP3s and high-definition MP4 options. For anyone leveraging **{kw}** for educational purposes, audio clarity is guaranteed.",
  "Experience uninterrupted conversions. Our interface is designed to be mobile-friendly and extremely responsive, meaning you can easily achieve your goals using **{kw}** on your iPhone, Android, Mac, or Windows PC without losing performance."
];

const faqTemplates = [
  [
    { q: "Is this service really free?", a: "Yes, our converter is completely free of charge for educational and personal use." },
    { q: "Is registration required?", a: "No, you don't need to sign up, log in, or install any sketchy apps." },
    { q: "How long does conversion take?", a: "Most files process within seconds depending on your internet connection and the file length." }
  ],
  [
    { q: "Are my files stored on your server?", a: "No. We have a robust 0-log and no-storage policy. Your data is never saved." },
    { q: "What is the maximum quality available?", a: "We support up to 320kbps for audio and 1080p for video, depending on the source." },
    { q: "Does this work on smartphones?", a: "Absolutely! Our platform is fully compatible with Android and iOS browsers." }
  ]
];

function getRandom(arr, seed) {
  // Simple seeded random to keep variations consistent per slug
  let h = 0;
  for(let i = 0; i < seed.length; i++) h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  // Normalize (ensure it's strictly less than 1)
  const num = Math.abs(h) / 2147483649; 
  return arr[Math.floor(num * arr.length)];
}

function processTemplate(str, kw) {
  const Kw = kw.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return str.replace(/\{kw\}/g, Kw);
}

function slugify(text) {
  return text.toLowerCase().trim().replace(/[\s\W-]+/g, '-');
}

const seoDataList = keywords.map((kw, index) => {
  const h1 = kw.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const seed = kw;
  return {
    id: index,
    slug: slugify(kw),
    keyword: kw,
    title: processTemplate(getRandom(titleTemplates, seed + "1"), kw),
    description: processTemplate(getRandom(descTemplates, seed + "2"), kw),
    h1: h1,
    content: {
      p1: processTemplate(getRandom(p1Templates, seed + "3"), kw),
      p2: processTemplate(getRandom(p2Templates, seed + "4"), kw),
      features: [
        "100% Free - No hidden costs or subscriptions",
        "No Installation required - fully web-based",
        "Fast processing time with no quality loss",
        "Privacy guaranteed - zero file storage"
      ]
    },
    faqs: getRandom(faqTemplates, seed + "5"),
    // Generate 5 random internal links (just slugs and keywords)
    relatedLinks: []
  };
});

// Assign related links
seoDataList.forEach((data, index) => {
  const related = [];
  for(let i=0; i<5; i++) {
     const randIdx = (index + i + Math.floor(Math.random() * 20) + 1) % seoDataList.length;
     related.push({
       slug: seoDataList[randIdx].slug,
       title: seoDataList[randIdx].keyword
     });
  }
  data.relatedLinks = related;
});

fs.writeFileSync('data/seoPages.json', JSON.stringify(seoDataList, null, 2));
console.log(`Successfully created ${seoDataList.length} SEO pages data.`);
