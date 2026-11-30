import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const blogPosts = [
  {
    id: 1,
    title: 'Architecting Scalable Microservices with Go',
    date: 'Oct 24, 2023',
    excerpt: 'An in-depth look at designing resilient and high-throughput microservices for modern cloud environments using Go.',
    tags: ['Go', 'Architecture', 'Microservices'],
  },
  {
    id: 2,
    title: 'Optimizing React Rendering Performance',
    date: 'Sep 12, 2023',
    excerpt: 'Techniques and best practices to prevent unnecessary re-renders in large scale React applications.',
    tags: ['React', 'Performance', 'Frontend'],
  },
  {
    id: 3,
    title: 'Ethical Machine Learning: Mitigating Bias',
    date: 'Aug 05, 2023',
    excerpt: 'How to implement fairness constraints and audit models to ensure ethical outcomes in predictive systems.',
    tags: ['Machine Learning', 'Ethics', 'AI'],
  },
];

const Blog = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main style={{ minHeight: '100vh', paddingTop: '120px', paddingBottom: '80px', background: 'var(--black)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="display-lg" style={{ marginBottom: '1rem' }}>
            Blog & <span className="text-gradient">Insights</span>
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--white-soft)', marginBottom: '3rem', maxWidth: '550px' }}>
            Sharing technical learnings, architectural patterns, and thoughts on engineering.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="View"
              style={{
                padding: '28px',
                background: 'rgba(255,255,255,0.015)',
                border: '1px solid var(--line)',
                borderRadius: '16px',
                transition: 'transform 0.4s, border-color 0.4s',
              }}
              whileHover={{ y: -4, borderColor: 'rgba(99,102,241,0.3)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '13px', color: 'var(--white-muted)', fontFamily: 'var(--font-sans)' }}>{post.date}</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {post.tags.map(tag => (
                    <span key={tag} style={{ fontSize: '10px', padding: '3px 8px', background: 'rgba(255,255,255,0.04)', borderRadius: '100px', color: 'var(--white-muted)', fontWeight: 500 }}>{tag}</span>
                  ))}
                </div>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--white)', marginBottom: '10px' }}>{post.title}</h2>
              <p style={{ color: 'var(--white-soft)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '14px' }}>{post.excerpt}</p>
              <span style={{ color: 'var(--accent)', fontSize: '13px', fontWeight: 600 }}>Read Article →</span>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Blog;
