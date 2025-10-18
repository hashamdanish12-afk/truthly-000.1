import { useEffect, useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import FeedItem from '../components/FeedItem';
import rssSources from '../rssSources';

const DUMMY = [
  { title: 'Local community protest: voices on the street', description: 'Short summary: community rallies for change.', link: '#', source: 'GroundUp', pubDate: new Date().toISOString() },
  { title: 'Viral TikTok trend explodes across campuses', description: 'What started as a meme now sparks debate.', link: '#', source: 'GenZ', pubDate: new Date().toISOString() },
  { title: 'Underdog team pulls off stunning win', description: 'Sports recap and fan reactions.', link: '#', source: 'Deadspin', pubDate: new Date().toISOString() }
];

export default function Home() {
  const [items, setItems] = useState(DUMMY);
  const [loading, setLoading] = useState(false);
  const page = useRef(0);

  useEffect(() => {
    // Try load live feeds in background without blocking UI
    async function loadFeeds() {
      setLoading(true);
      const all = [];
      for (const s of rssSources.slice(0, 8)) {
        try {
          const res = await fetch(`/api/rss?url=${encodeURIComponent(s.url)}`);
          const j = await res.json();
          if (j.ok && j.items) {
            all.push(...j.items.map(it => ({ ...it, source: s.name })));
          }
        } catch (e) {
          // ignore
        }
      }
      if (all.length) {
        const sorted = all.sort((a,b) => new Date(b.pubDate||0) - new Date(a.pubDate||0));
        setItems(prev => [...sorted.slice(0,20)]);
      }
      setLoading(false);
    }
    loadFeeds();
  }, []);

  // simple infinite scroll: load more dummy items when near bottom
  useEffect(() => {
    function onScroll() {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
        // append more if available (dummy)
        page.current += 1;
        if (page.current <= 3) {
          setItems(prev => [...prev, ...DUMMY.map(d => ({ ...d, title: d.title + ' (more)' }))]);
        }
      }
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div>
      <Navbar />
      <main className="container">
        <section className="feed">
          {loading && <div className="muted">Loading live stories...</div>}
          {items.map((it, i) => <FeedItem key={i} item={it} />)}
          {!loading && items.length===0 && <div className="muted">No stories yet — check back soon.</div>}
        </section>
      </main>
    </div>
  )
}
