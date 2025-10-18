import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="logo">Truthly</div>
        <nav>
          <Link href="/"><a>Home</a></Link>
          <Link href="/genz"><a>Gen Z</a></Link>
          <Link href="/trending"><a>Trending</a></Link>
        </nav>
        <div className="actions">
          <a className="btn" href="#submit">Post</a>
        </div>
      </div>
    </header>
  )
}
