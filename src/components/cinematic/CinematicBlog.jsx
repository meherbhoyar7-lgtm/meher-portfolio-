import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import { BLOG_POSTS } from '../../data/blogPosts';

const CinematicBlog = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id="journal"
      data-surface="light"
      className="cinematic-section"
      style={{ background: 'var(--offwhite)', color: 'var(--ink)' }}
    >
      <div className="section-container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '3.5rem',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="badge-light">
              <span className="dot" />
              08 · Engineering Notes
            </span>
            <h2 className="display-lg" style={{ color: 'var(--ink)' }}>
              Writing &{' '}
              <span className="serif-italic text-gradient">Insights.</span>
            </h2>
          </motion.div>

          <MagneticButton strength={0.2}>
            <Link to="/blog" className="btn-outline-dark" data-cursor="Read">
              All Articles ↗
            </Link>
          </MagneticButton>
        </div>

        <div style={{ borderTop: '1px solid var(--line-light)' }}>
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              style={{
                borderBottom: '1px solid var(--line-light)',
                padding: 'clamp(1.5rem, 3vw, 2.25rem) 0',
                display: 'grid',
                gridTemplateColumns: 'minmax(120px, 0.3fr) minmax(240px, 1fr) minmax(240px, 1fr)',
                gap: '1.25rem 2.5rem',
                alignItems: 'baseline',
              }}
              className="projects-split-grid"
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-muted)' }}>
                {post.num} · {post.date}
              </span>

              <div>
                <Link
                  to="/blog"
                  data-cursor="Read"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    textDecoration: 'none',
                    display: 'inline-block',
                    marginBottom: '0.5rem',
                  }}
                >
                  {post.title}
                </Link>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {post.tags.map((t) => (
                    <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--blue)' }}>
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem', lineHeight: 1.65, margin: 0 }}>
                {post.excerpt}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CinematicBlog;
