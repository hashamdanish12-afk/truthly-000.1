export default function FeedItem({ item }) {
  return (
    <article className="card">
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-desc">{item.description || ''}</p>
        <div className="card-foot">
          <a className="read" href={item.link || '#'} target="_blank" rel="noreferrer">Read</a>
          <span className="source">{item.source || ''}</span>
        </div>
      </div>
    </article>
  )
}
