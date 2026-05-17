import React from 'react'
import './Blog.css'

const posts = [
  {
    id: 1,
    title: 'Top 5 Skills Employers Want in 2026',
    excerpt: 'Discover the most in-demand skills for technology and design roles and learn how to stay ahead of the curve.',
    date: 'April 19, 2026'
  },
  {
    id: 2,
    title: 'How to Build a Learning Routine That Lasts',
    excerpt: 'A practical guide for creating habits that keep you motivated and productive while learning online.',
    date: 'March 28, 2026'
  },
  {
    id: 3,
    title: 'Why Certifications Still Matter in Tech',
    excerpt: 'Understand the role of certifications in career growth, and how to choose the right ones for your path.',
    date: 'February 12, 2026'
  }
]

const Blog = () => {
  return (
    <div className="page blog-page">
      <div className="page-hero blog-hero">
        <div className="page-hero-content">
          <p className="eyebrow">From the blog</p>
          <h1>Insights, tips, and career advice for ambitious learners</h1>
          <p>Stay up to date with trends, best practices, and success stories from the world of online learning and professional development.</p>
        </div>
      </div>

      <div className="blog-section container">
        <div className="blog-grid">
          {posts.map(post => (
            <article key={post.id} className="blog-card">
              <p className="blog-date">{post.date}</p>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <button className="read-more">Read article</button>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Blog