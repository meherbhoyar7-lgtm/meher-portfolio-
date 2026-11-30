import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { BLOG_POSTS } from '../data/blogPosts';

const Blog = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <PageWrapper>
      <main style={{ minHeight: '100vh', paddingTop: '120px', paddingBottom: '88px', background: 'var(--ivory)', color: 'var(--ink)' }}>
        <div className="section-container" style={{ maxWidth: '940px' }}>
          <Link to="/" data-cursor="Back" style={{ color: 'var(--ink-soft)', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '2rem' }}>
            ← Back to Portfolio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: '3.5rem' }}
          >
            <span className="badge-light">
              <span className="dot" />
              Journal
            </span>
            <h1 className="display-lg" style={{ color: 'var(--ink)', marginBottom: '1rem' }}>
              Blog &{' '}
              <span className="serif-italic text-gradient">Insights.</span>
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)', maxWidth: '550px', lineHeight: 1.7 }}>
              Technical learnings, architectural patterns, and notes on software engineering and machine learning.
            </p>
          </motion.div>

          <div style={{ borderTop: '1px solid var(--line-light)' }}>
            {BLOG_POSTS.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  padding: '2.25rem 0',
                  borderBottom: '1px solid var(--line-light)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-muted)' }}>{post.num} · {post.date}</span>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {post.tags.map((tag) => (
                      <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--blue)' }}>#{tag}</span>
                    ))}
                  </div>
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 700, color: 'var(--ink)', marginBottom: '10px' }}>
                  {post.title}
                </h2>
                <p style={{ color: 'var(--ink-soft)', lineHeight: 1.75, fontSize: '0.98rem', maxWidth: '68ch' }}>
                  {post.excerpt}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
    </PageWrapper>
  );
};

export default Blog;
