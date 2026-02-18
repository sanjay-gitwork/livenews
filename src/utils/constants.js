export const PROXIES = [
  "https://corsproxy.io/?",
  "https://api.allorigins.win/raw?url=",
  "https://thingproxy.freeboard.io/fetch/"
];

export const SPONSORED_ADS = [
  { title: "🚀 Master Generative AI", desc: "Join the #1 rated AI Bootcamp. Build real-world projects, learn LLMs, and get hired.", link: "https://openai.com" },
  { title: "⚡ Deploy Apps in Seconds", desc: "The fastest cloud hosting for developers. Get $200 free credit to host your next project.", link: "https://digitalocean.com" },
  { title: "🛡️ Secure Your Online Privacy", desc: "Don't let ISPs track your data. Get the world's fastest VPN for just $2/mo.", link: "https://nordvpn.com" },
  { title: "📈 Trade Crypto Like a Pro", desc: "Zero fees on your first 100 trades. Join millions of users on the world's most secure exchange.", link: "https://coinbase.com" },
  { title: "🎨 Design Stunning UI/UX", desc: "Learn from Google & Apple designers. Get access to 50+ courses and upgrade your career.", link: "https://dribbble.com" }
];

export const CATEGORIES = [
  'General', 'World', 'Tech', 'AI', 'Business', 'India', 
  'Sports', 'Entertainment', 'Gaming', 'Crypto', 
  'Science', 'Design', 'Health', 'Auto'
];

export const DEFAULT_SOURCES = [
  // --- GENERAL ---
  { name: "CNN", url: "http://rss.cnn.com/rss/edition.rss", cat: "General" },
  { name: "BBC", url: "https://feeds.bbci.co.uk/news/world/rss.xml", cat: "General" },
//   { name: "Reuters", url: "https://news.google.com/rss/search?q=site:reuters.com", cat: "General" },
//   { name: "AP News", url: "https://news.google.com/rss/search?q=site:apnews.com", cat: "General" },
  { name: "NPR", url: "https://feeds.npr.org/1001/rss.xml", cat: "General" },
  { name: "The Guardian", url: "https://www.theguardian.com/world/rss", cat: "General" },

  // --- WORLD ---
  { name: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", cat: "World" },
  { name: "DW", url: "https://rss.dw.com/xml/rss-en-all", cat: "World" },
  { name: "France 24", url: "https://www.france24.com/en/rss", cat: "World" },
  { name: "CBC Canada", url: "https://www.cbc.ca/cmlink/rss-topstories", cat: "World" },
  { name: "Sky News", url: "https://feeds.skynews.com/feeds/rss/world.xml", cat: "World" },
  { name: "Global News", url: "https://globalnews.ca/feed/", cat: "World" },
  { name: "Euronews", url: "https://www.euronews.com/rss?format=xml", cat: "World" },

  // --- TECH ---
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml", cat: "Tech" },
  { name: "TechCrunch", url: "https://techcrunch.com/feed/", cat: "Tech" },
  { name: "Wired", url: "https://www.wired.com/feed/rss", cat: "Tech" },
  { name: "Engadget", url: "https://www.engadget.com/rss.xml", cat: "Tech" },
  { name: "Ars Technica", url: "https://arstechnica.com/feed/", cat: "Tech" },
  { name: "9to5Mac", url: "https://9to5mac.com/feed/", cat: "Tech" },
  { name: "Android Authority", url: "https://www.androidauthority.com/feed/", cat: "Tech" },
  { name: "The Next Web", url: "https://thenextweb.com/feed", cat: "Tech" },
  { name: "VentureBeat", url: "https://venturebeat.com/feed/", cat: "Tech" },
  { name: "Gizmodo", url: "https://gizmodo.com/rss", cat: "Tech" },
  { name: "ZDNet", url: "https://www.zdnet.com/news/rss.xml", cat: "Tech" },
  { name: "Mashable", url: "https://mashable.com/feed", cat: "Tech" },
  { name: "MacRumors", url: "https://www.macrumors.com/macrumors.xml", cat: "Tech" },

  // --- AI & FUTURE ---
  { name: "MIT Tech Review", url: "https://www.technologyreview.com/feed/", cat: "AI" },
  { name: "OpenAI Blog", url: "https://news.google.com/rss/search?q=site:openai.com/blog", cat: "AI" },
  { name: "Singularity Hub", url: "https://singularityhub.com/feed/", cat: "AI" },
  { name: "VentureBeat AI", url: "https://venturebeat.com/category/ai/feed/", cat: "AI" },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", cat: "AI" },

  // --- BUSINESS ---
  { name: "Forbes", url: "https://www.forbes.com/business/feed/", cat: "Business" },
  { name: "Bloomberg", url: "https://news.google.com/rss/search?q=site:bloomberg.com", cat: "Business" },
  { name: "CNBC", url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", cat: "Business" },
  { name: "Financial Times", url: "https://www.ft.com/?format=rss", cat: "Business" },
  { name: "Business Insider", url: "https://feeds.businessinsider.com/custom/type/top-stories", cat: "Business" },
  { name: "Yahoo Finance", url: "https://finance.yahoo.com/news/rssindex", cat: "Business" },
  { name: "Fortune", url: "https://fortune.com/feed", cat: "Business" },
  { name: "Entrepreneur", url: "https://www.entrepreneur.com/latest.rss", cat: "Business" },
  { name: "MarketWatch", url: "http://feeds.marketwatch.com/marketwatch/topstories/", cat: "Business" },
  { name: "EU Startups", url: "https://news.google.com/rss/search?q=site:eu-startups.com", cat: "Business" },

  // --- INDIA ---
  { name: "NDTV", url: "https://feeds.feedburner.com/ndtvnews-india-news", cat: "India" },
  { name: "Hindustan Times", url: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml", cat: "India" },
  { name: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", cat: "India" },
  { name: "Indian Express", url: "https://indianexpress.com/feed/", cat: "India" },
  { name: "The Hindu", url: "https://www.thehindu.com/news/national/feeder/default.rss", cat: "India" },
  { name: "Mint", url: "https://www.livemint.com/rss/news", cat: "India" },
  { name: "ABP Live", url: "https://news.google.com/rss/search?q=site:abplive.com", cat: "India" },
  { name: "News18", url: "https://www.news18.com/common-feeds/v1/eng/rss/latest-news.xml", cat: "India" },
  { name: "India Today", url: "https://www.indiatoday.in/rss/1206584", cat: "India" },

  // --- SPORTS ---
  { name: "ESPN", url: "https://www.espn.com/espn/rss/news", cat: "Sports" },
  { name: "Sky Sports", url: "https://www.skysports.com/rss/12040", cat: "Sports" },
  { name: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/rss.xml", cat: "Sports" },
  { name: "Bleacher Report", url: "https://bleacherreport.com/articles/feed", cat: "Sports" },
  { name: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/", cat: "Sports" },
  { name: "Sports Illustrated", url: "https://www.si.com/.rss/full/", cat: "Sports" },
  { name: "F1", url: "https://www.formula1.com/content/fom-website/en/latest/all.xml", cat: "Sports" },
  { name: "NBA", url: "https://www.nba.com/rss/nba_rss.xml", cat: "Sports" },
  { name: "NFL", url: "https://www.nfl.com/rss/rsslanding?searchString=home", cat: "Sports" },
  { name: "Goal.com", url: "https://www.goal.com/en/feeds/news", cat: "Sports" },

  // --- ENTERTAINMENT ---
  { name: "Variety", url: "https://variety.com/feed/", cat: "Entertainment" },
  { name: "Hollywood Reporter", url: "https://www.hollywoodreporter.com/feed/", cat: "Entertainment" },
  { name: "Deadline", url: "https://deadline.com/feed/", cat: "Entertainment" },
  { name: "Rolling Stone", url: "https://www.rollingstone.com/feed/", cat: "Entertainment" },
  { name: "Billboard", url: "https://www.billboard.com/feed/", cat: "Entertainment" },
  { name: "TMZ", url: "https://www.tmz.com/rss.xml", cat: "Entertainment" },
  { name: "Entertainment Weekly", url: "https://ew.com/feed/", cat: "Entertainment" },
  { name: "Vulture", url: "https://www.vulture.com/rss/index.xml", cat: "Entertainment" },
  { name: "E! Online", url: "https://www.eonline.com/syndication/feeds/rssfeeds/topstories.xml", cat: "Entertainment" },

  // --- GAMING ---
  { name: "IGN", url: "https://feeds.ign.com/ign/news", cat: "Gaming" },
  { name: "Polygon", url: "https://www.polygon.com/rss/index.xml", cat: "Gaming" },
  { name: "Kotaku", url: "https://kotaku.com/rss", cat: "Gaming" },
  { name: "GameSpot", url: "https://www.gamespot.com/feeds/news/", cat: "Gaming" },
  { name: "PC Gamer", url: "https://www.pcgamer.com/rss/", cat: "Gaming" },
  { name: "Eurogamer", url: "https://www.eurogamer.net/?format=rss", cat: "Gaming" },
  { name: "Destructoid", url: "https://www.destructoid.com/feed/", cat: "Gaming" },
  { name: "Nintendo Life", url: "https://www.nintendolife.com/feeds/latest", cat: "Gaming" },

  // --- CRYPTO ---
  { name: "CoinDesk", url: "https://www.coindesk.com/arc/outboundfeeds/rss/", cat: "Crypto" },
  { name: "Cointelegraph", url: "https://cointelegraph.com/rss", cat: "Crypto" },
  { name: "Decrypt", url: "https://decrypt.co/feed", cat: "Crypto" },
  { name: "Bitcoin Magazine", url: "https://bitcoinmagazine.com/feed", cat: "Crypto" },
  { name: "CryptoSlate", url: "https://cryptoslate.com/feed/", cat: "Crypto" },

  // --- SCIENCE ---
  { name: "NASA", url: "https://www.nasa.gov/rss/dyn/breaking_news.rss", cat: "Science" },
  { name: "Space.com", url: "https://www.space.com/feeds/all", cat: "Science" },
  { name: "ScienceDaily", url: "https://www.sciencedaily.com/rss/top/science.xml", cat: "Science" },
  { name: "National Geographic", url: "https://www.nationalgeographic.com/ngm/rss/", cat: "Science" },
  { name: "New Scientist", url: "https://www.newscientist.com/feed/home", cat: "Science" },
  { name: "Phys.org", url: "https://phys.org/rss-feed/", cat: "Science" },
  { name: "Live Science", url: "https://www.livescience.com/feeds/all", cat: "Science" },

  // --- DESIGN & LIFESTYLE ---
  { name: "Dezeen", url: "https://www.dezeen.com/feed", cat: "Design" },
  { name: "Wallpaper", url: "https://www.wallpaper.com/feeds/all", cat: "Design" },
  { name: "Design Milk", url: "https://design-milk.com/feed/", cat: "Design" },
  { name: "Architectural Digest", url: "https://www.architecturaldigest.com/feed/rss", cat: "Design" },
  { name: "Hypebeast", url: "https://hypebeast.com/feeds/rss", cat: "Design" },
  { name: "Highsnobiety", url: "https://www.highsnobiety.com/feed/", cat: "Design" },

  // --- HEALTH ---
  { name: "WebMD", url: "https://rssfeeds.webmd.com/rss/rss.aspx?RSSSource=rss_public_health_news", cat: "Health" },
  { name: "Healthline", url: "https://www.healthline.com/feed/news", cat: "Health" },
  { name: "Medical News Today", url: "https://www.medicalnewstoday.com/feed", cat: "Health" },
  { name: "Psychology Today", url: "https://www.psychologytoday.com/us/feed", cat: "Health" },
  
  // --- AUTO ---
  { name: "Top Gear", url: "https://www.topgear.com/car-news/rss.xml", cat: "Auto" },
  { name: "Autoblog", url: "https://www.autoblog.com/rss.xml", cat: "Auto" },
  { name: "Motor1", url: "https://www.motor1.com/rss/news/all/", cat: "Auto" },
  { name: "Car and Driver", url: "https://www.caranddriver.com/rss/all.xml", cat: "Auto" }
];