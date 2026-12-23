export default function BlogCard({ post }) {
  const date = new Date(post.date + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <article className={`card ${post.category.toLowerCase()}`}>
      <img src={post.image} alt={post.title} loading="lazy" />
      <div className="card-body">
        <span className="tag">{post.category}</span>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <div className="meta">
          <span>{post.author}</span>
          <time dateTime={post.date}>{date}</time>
        </div>
      </div>
    </article>
  )
}
