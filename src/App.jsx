import { useState } from 'react'
import posts from './data/posts.json'
import Header from './components/Header.jsx'
import BlogCard from './components/BlogCard.jsx'
import Footer from './components/Footer.jsx'

const categories = ['All', 'Technology', 'Travel', 'Lifestyle']

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const query = search.trim().toLowerCase()

  // A post must match BOTH the category and the search text
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = category === 'All' || post.category === category
    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Header />
      <main id="posts" className="container">
        <h1>Stories worth a slow read</h1>
        <p className="intro">Ideas on technology, travel and everyday living.</p>

        <div className="controls">
          <input
            type="search"
            aria-label="Search posts"
            placeholder="Search by title or description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filters">
            {categories.map((name) => (
              <button
                key={name}
                className={category === name ? 'active' : ''}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="empty">No posts found. Try another word or category.</p>
        )}
      </main>
      <Footer />
    </>
  )
}
