import React from 'react';
import PageWrapper from '../components/PageWrapper';

const blogPosts = [
  {
    id: 1,
    title: 'Architecting Scalable Microservices with Go',
    date: 'Oct 24, 2023',
    excerpt: 'An in-depth look at designing resilient and high-throughput microservices for modern cloud environments using Go.',
    tags: ['Go', 'Architecture', 'Microservices']
  },
  {
    id: 2,
    title: 'Optimizing React Rendering Performance',
    date: 'Sep 12, 2023',
    excerpt: 'Techniques and best practices to prevent unnecessary re-renders in large scale React applications.',
    tags: ['React', 'Performance', 'Frontend']
  },
  {
    id: 3,
    title: 'Ethical Machine Learning: Mitigating Bias',
    date: 'Aug 05, 2023',
    excerpt: 'How to implement fairness constraints and audit models to ensure ethical outcomes in predictive systems.',
    tags: ['Machine Learning', 'Ethics', 'AI']
  }
];

const Blog = () => {
  return (
    <PageWrapper>
      <div style={{ paddingTop: '120px', paddingBottom: '80px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '800px', padding: '0 20px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontFamily: 'var(--font-display)', marginBottom: '1rem', color: 'var(--bg-white)', fontWeight: 800 }}>
            Blog & Insights
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--soft)', marginBottom: '4rem', maxWidth: '600px' }}>
            Sharing my technical learnings, architectural patterns, and thoughts on software engineering and machine learning.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {blogPosts.map(post => (
              <article key={post.id} style={{ 
                padding: '32px', 
                background: 'rgba(255,255,255,0.02)', 
                border: '1px solid var(--line-dark)', 
                borderRadius: '16px',
                transition: 'transform 0.3s, background 0.3s',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '14px', color: 'var(--soft)', fontFamily: 'var(--font-mono)' }}>{post.date}</span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {post.tags.map(tag => (
                      <span key={tag} style={{ 
                        fontSize: '11px', padding: '4px 10px', 
                        background: 'rgba(255,255,255,0.05)', 
                        borderRadius: '100px', color: 'var(--soft)' 
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--bg-white)', marginBottom: '12px', fontFamily: 'var(--font-display)' }}>
                  {post.title}
                </h2>
                <p style={{ color: 'var(--soft)', lineHeight: 1.6 }}>
                  {post.excerpt}
                </p>
                <div style={{ marginTop: '20px', color: 'var(--cyan)', fontSize: '14px', fontWeight: 600 }}>
                  Read Article →
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Blog;
