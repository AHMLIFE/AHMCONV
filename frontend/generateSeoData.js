/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');

const actions = [
  { term: "convert", intent: "Transactional" },
  { term: "download", intent: "Transactional" },
  { term: "extract", intent: "Transactional" },
  { term: "save", intent: "Transactional" },
  { term: "free download", intent: "Transactional" },
  { term: "how to convert", intent: "Informational" },
  { term: "how to download", intent: "Informational" },
  { term: "best way to convert", intent: "Informational" }
];

const sources = [
  "youtube video", "youtube shorts", "youtube playlist", "youtube audio",
  "instagram reels", "instagram video", "facebook video", 
  "tiktok video", "twitter video", "vimeo video", "any video"
];

const targets = [
  "to mp3", "to mp4", "to audio", "to mp3 320kbps", "to hd mp4", "to 1080p video"
];

const modifiers = [
  "online free", "fast", "no signup", "no app", "without software", "instantly", 
  "high quality", "on pc", "on mac", "on iphone", "on android", "browser based"
];

const generatedKeywords = [];
for (const action of actions) {
  for (const source of sources) {
    for (const target of targets) {
      for (const modifier of modifiers) {
        generatedKeywords.push({
          kw: `${action.term} ${source} ${target} ${modifier}`.trim(),
          intent: action.intent
        });
        generatedKeywords.push({
          kw: `${source} ${target} ${modifier} ${action.term}`.trim(),
          intent: action.intent
        });
      }
    }
  }
}

// Predictable seed-based shuffle
function seededRandom(seed) {
  let h = 0;
  for(let i = 0; i < seed.length; i++) h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  return function() {
    h = Math.imul(31, h) + 1 | 0;
    return Math.abs(h) / 2147483649;
  };
}

const random = seededRandom("seo-seed-2026");

function shuffle(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

const uniqueSet = new Set();
const keywordsWithIntent = [];

for (const item of shuffle(generatedKeywords)) {
  // Ensure we don't have duplicates and keep length reasonable for SEO slugs
  if (!uniqueSet.has(item.kw) && item.kw.length < 65) {
    uniqueSet.add(item.kw);
    keywordsWithIntent.push(item);
  }
  if (keywordsWithIntent.length >= 500) break;
}

const titleTemplates = [
  "Best {kw} (2026 Free)",
  "Instant {kw} Now",
  "Ultimate {kw} Tool",
  "Fast & Easy {kw}",
  "Secure {kw} 2026",
  "Top {kw} Online"
];

const descTemplates = [
  "Get the ultimate {kw} of 2026. 100% free, lightning-fast downloads with zero ads or signups. Try it instantly!",
  "Need a fast {kw}? Use the most secure converter of 2026. Get crystal-clear audio in seconds without any software.",
  "Our easy {kw} guarantees instant, high-quality results. 100% secure, zero registration. Try it for free today!",
  "Experience the fastest {kw}. Convert files instantly in 2026 with no limits, no fees, and absolute privacy.",
  "Unlock the best {kw} experience. 100% free and lightning fast. No downloads or signups required. Try it now!"
];

const p1Templates = [
  "**How can I {kw} easily?** If you are wondering how to {kw} without any hassle, the answer is simple. Just paste your video URL into our free converter above, choose your preferred format like MP3 or MP4, and click download. It works instantly right in your web browser.",
  "**What is the best way to {kw}?** The fastest and safest way to {kw} is by using our online media tool. You do not need to download any apps or register for an account. Simply enter your link, and our system will extract high-quality audio or video for you in seconds.",
  "**Can I {kw} for free?** Yes, you can completely {kw} for free using our platform. Whether you are using a smartphone or a computer, our tool gives you direct access to unlimited conversions. Just paste the link, hit convert, and save the file directly to your device."
];

const p2Templates = [
  "**Why choose our tool to {kw}?** When searching for the best tool to {kw}, security and speed matter most. Our service is fully encrypted and we never store your files. It is highly optimized for mobile devices, meaning you get crystal-clear 320kbps audio or HD video on iPhone, Android, Mac, and PC.",
  "**Is it safe to {kw} online?** Absolutely. If you want to {kw} securely, our platform is the perfect choice. We run a strict zero-log policy, ensuring complete privacy. Plus, because it is cloud-based, it uses no system resources, making it the most efficient way to grab your media on the go.",
  "**How fast can I {kw}?** Thanks to our advanced cloud servers, you can {kw} almost instantly. Say goodbye to slow downloads and annoying pop-up ads. Our clean interface guarantees a smooth experience, letting you save your favorite educational content or podcasts with zero delays."
];

const faqTemplates = [
  [
    { q: "How do I {kw} on my phone?", a: "To {kw} on your mobile device, simply copy the video link from your app, open our website in your browser, paste the link, and tap download. It works perfectly on both iOS and Android." },
    { q: "Do I need to install software to {kw}?", a: "No, you do not need to install any apps or software. Our tool is 100% web-based and runs directly in your browser." },
    { q: "Is it safe and private?", a: "Yes. We do not store your files or track your history. Everything is processed in real-time and immediately deleted from our servers." }
  ],
  [
    { q: "What is the fastest way to {kw}?", a: "The quickest method is using our free online converter. Just paste the URL into the search box, select your quality, and download it instantly." },
    { q: "What audio quality will I get?", a: "We provide the highest quality possible, supporting up to crystal-clear 320kbps MP3 audio and 1080p HD video." },
    { q: "Are there any download limits?", a: "No, there are zero limits. You can convert and download as many files as you want without any restrictions." }
  ]
];

function getRandom(arr, seed) {
  let h = 0;
  for(let i = 0; i < seed.length; i++) h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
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

const seoDataList = keywordsWithIntent.map((item, index) => {
  const kw = item.kw;
  const h1 = kw.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const seed = kw;
  return {
    id: index,
    slug: slugify(kw),
    keyword: kw,
    intentCategory: item.intent,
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
