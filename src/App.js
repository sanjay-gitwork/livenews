import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';

// Components
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import FilterBar from './components/FilterBar';
import NewsCard from './components/NewsCard';
import SponsoredCard from './components/SponsoredCard';
import SourceManager from './components/SourceManager';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

// Utils
import { PROXIES, DEFAULT_SOURCES } from './utils/constants';
import { getSource } from './utils/helpers';

// --- API HELPER (Moved outside component to avoid dependency issues) ---
const fetchRSS = async (url) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  for (const proxy of PROXIES) {
    try {
      const res = await fetch(proxy + encodeURIComponent(url), { signal: controller.signal });
      clearTimeout(timeoutId);
      if(!res.ok) throw new Error("Proxy error");
      const text = await res.text();
      if(text.includes("<rss") || text.includes("<feed") || text.includes("<?xml")) return text;
    } catch (e) {
      if (e.name === 'AbortError') break;
      continue;
    }
  }
  throw new Error("Failed");
};

function App() {
  // --- STATE ---
  const [category, setCategory] = useState('custom');
  const [view, setView] = useState('news');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSources, setActiveSources] = useState([]);
  const [showContact, setShowContact] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // --- PERSISTENT STATE ---
  const [myFeedUrls, setMyFeedUrls] = useState(() => JSON.parse(localStorage.getItem("myFeedUrls") || "[]"));
  const [customSources, setCustomSources] = useState(() => JSON.parse(localStorage.getItem("customSources") || "[]"));
  const [bookmarks, setBookmarks] = useState(() => JSON.parse(localStorage.getItem("bookmarks") || "[]"));
  const [deleted, setDeleted] = useState(() => JSON.parse(localStorage.getItem("deletedNews") || "[]"));

  const allSources = useMemo(() => [...DEFAULT_SOURCES, ...customSources], [customSources]);
  
  // --- EFFECTS ---
  useEffect(() => localStorage.setItem("myFeedUrls", JSON.stringify(myFeedUrls)), [myFeedUrls]);
  useEffect(() => localStorage.setItem("customSources", JSON.stringify(customSources)), [customSources]);
  useEffect(() => localStorage.setItem("bookmarks", JSON.stringify(bookmarks)), [bookmarks]);
  useEffect(() => localStorage.setItem("deletedNews", JSON.stringify(deleted)), [deleted]);

  // --- LOGIC: FETCHING ---
  // wrapped in useCallback to fix dependency warning
  const loadNews = useCallback(async () => {
    // 1. If "My Feed" is empty, go to manager
    if (category === 'custom' && myFeedUrls.length === 0) {
      setView('sources');
      return;
    }
    
    // 2. Load Bookmarks
    if (category === 'bookmarks') {
      setArticles(bookmarks);
      setView('news');
      return;
    }

    setLoading(true);
    setView('news');
    setArticles([]);

    // 3. FILTER LOGIC UPDATED:
    // This ensures we ONLY fetch urls that are inside 'myFeedUrls' (User Selected).
    // Then we filter those by the active category.
    const urlsToFetch = allSources
      .filter(source => myFeedUrls.includes(source.url)) // Step A: Only subscribed sites
      .filter(source => category === 'custom' || source.cat.toLowerCase() === category.toLowerCase()) // Step B: Match category
      .map(source => source.url);

    if (urlsToFetch.length === 0) {
      setLoading(false);
      return;
    }

    const promises = urlsToFetch.map(async (url) => {
      try {
        const str = await fetchRSS(url);
        const data = new DOMParser().parseFromString(str, "text/xml");
        const items = Array.from(data.querySelectorAll("item"));
        return items.map(item => {
          const title = item.querySelector("title")?.textContent || "";
          const link = item.querySelector("link")?.textContent || "";
          let descRaw = item.querySelector("description")?.textContent || item.querySelector("encoded")?.textContent || item.querySelector("content")?.textContent || "";
          const div = document.createElement("div");
          div.innerHTML = descRaw;
          const description = div.textContent || div.innerText || "";
          const pubDate = item.querySelector("pubDate")?.textContent || new Date().toISOString();
          
          if (!description || description.trim().length === 0) return null;
          return { title, link, description, pubDate };
        }).filter(Boolean);
      } catch { return []; }
    });

    const results = await Promise.all(promises);
    const flatArticles = results.flat();
    const unique = Array.from(new Map(flatArticles.map(item => [item.link, item])).values());
    unique.sort((a,b) => new Date(b.pubDate) - new Date(a.pubDate));
    
    setArticles(unique);
    setLoading(false);
    
    // Update the Filter Bar chips based on what we actually loaded
    setActiveSources([...new Set(unique.map(item => getSource(item.link)))]);

  }, [category, myFeedUrls, allSources, bookmarks]); // Logic updates if these change

  // Now safe to include loadNews in dependency array
  useEffect(() => { 
    loadNews(); 
    setSearchTerm(''); 
  }, [loadNews]);

  // --- HANDLERS ---
  const handleBookmark = (item) => {
    const exists = bookmarks.find(b => b.link === item.link);
    if (exists) {
      setBookmarks(prev => prev.filter(b => b.link !== item.link));
      showToast("Removed from Saved");
    } else {
      setBookmarks(prev => [...prev, item]);
      showToast("Saved to Bookmarks");
    }
  };

  const handleDelete = (link) => {
    if(category === 'bookmarks') handleBookmark({link});
    else setDeleted(prev => [...prev, link]);
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // --- RENDER ---
  const filteredArticles = articles.filter(a => {
    if (category === 'bookmarks') return (a.title + a.description).toLowerCase().includes(searchTerm.toLowerCase());
    return !deleted.includes(a.link) && 
           activeSources.includes(getSource(a.link)) && 
           (a.title + a.description).toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="App">
      <Header 
        onLogoClick={() => {setCategory('custom'); setView('news')}}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onRefresh={loadNews}
        loading={loading}
        view={view}
      />

      <CategoryNav activeCategory={category} setCategory={setCategory} />

      {/* Filter Bar */}
      {view === 'news' && category !== 'bookmarks' && (
        <FilterBar 
          articles={articles}
          activeSources={activeSources} 
          setActiveSources={setActiveSources}
          onViewSources={() => setView('sources')}
        />
      )}

      <main>
        {loading && <div className="loading"><span className="spinner"></span> Fetching stories...</div>}
        
        {view === 'sources' ? (
          <SourceManager 
            allSources={allSources}
            myFeedUrls={myFeedUrls}
            customSources={customSources}
            onToggle={(url) => setMyFeedUrls(prev => prev.includes(url) ? prev.filter(u => u !== url) : [...prev, url])}
            onAddCustom={(url, name, cat) => {
                if(!url) return alert("Enter URL");
                setCustomSources(p => [...p, { name: name || new URL(url).hostname, url, cat }]);
                setMyFeedUrls(p => [...p, url]);
                showToast("Source Added!");
            }}
            onRemoveCustom={(url) => {
                setCustomSources(p => p.filter(s => s.url !== url));
                setMyFeedUrls(p => p.filter(u => u !== url));
            }}
            onSave={() => { setView('news'); loadNews(); }}
          />
        ) : (
          !loading && (
            <>
              {filteredArticles.length === 0 && <p className="empty">No articles found.</p>}
              
              {filteredArticles.length > 0 && <SponsoredCard index={0} label="FEATURED" />}
              {filteredArticles.length > 0 && <SponsoredCard index={1} label="PARTNER" />}

              {filteredArticles.map((article, index) => (
                <React.Fragment key={article.link}>
                  <NewsCard 
                    item={article} 
                    isBookmarked={bookmarks.some(b => b.link === article.link)}
                    onBookmark={handleBookmark}
                    onDelete={handleDelete}
                  />
                  {(index + 1) % 6 === 0 && <SponsoredCard index={2 + Math.floor(index / 6)} label="SPONSORED" />}
                </React.Fragment>
              ))}
            </>
          )
        )}
      </main>

      <Footer onContact={() => setShowContact(true)} />
      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
      <div className={`toast ${toastMsg ? 'show' : ''}`}>{toastMsg}</div>
    </div>
  );
}

export default App;