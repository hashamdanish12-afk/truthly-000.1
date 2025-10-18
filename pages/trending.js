import Navbar from '../components/Navbar';
import FeedItem from '../components/FeedItem';
import rssSources from '../rssSources';
import { useEffect, useState } from 'react';

export default function Trending() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    async function load() {
      const all = [];
      for (const s of rssSources) {
        try {
          const res = await fetch(`/api/rss?url=${encodeURIComponent(s.url)}`);
          const j = await res.json();
          if (j.ok && j.items) all.push(...j.items.map((it) => ({ ...it, source: s.name })));
        } catch {}
      }
      // naive trending: most recent
      const sorted = all.sort((a,b)=> new Date(b.pubDate||0)-new Date(a.pubDate||0));
      setItems(sorted.slice(0,50));
    }
    load();
  }, []);
  return (
    <div>
      <Navbar />
      <main className="container">
        <h1 className="page-title">Trending</h1>
        {items.map((it,i)=> <FeedItem key={i} item={it} />)}
      </main>
    </div>
  )
}
