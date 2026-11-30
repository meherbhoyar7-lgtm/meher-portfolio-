import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';

const FALLBACK_REPOS = [
  {
    name: 'Real-Time Analytics & Audit Trail Dashboard',
    language: 'Java · React',
    description: 'Microservice audit system uniting React, Spring Boot, Python gateway, and Node.js.',
    html_url: 'https://github.com/meherbhoyar7-lgtm',
  },
  {
    name: 'CreditFairML',
    language: 'Python',
    description: 'Algorithmic fairness pipeline exploring bias mitigation in credit approvals.',
    html_url: 'https://github.com/meherbhoyar7-lgtm',
  },
  {
    name: 'Placement Prediction',
    language: 'Python',
    description: 'Predictive ML modeling for campus placement outcomes from academic & skill data.',
    html_url: 'https://github.com/meherbhoyar7-lgtm',
  },
  {
    name: 'Fraud & Churn Prediction',
    language: 'Python',
    description: 'Dual classification workflows for fraud anomaly detection and customer retention.',
    html_url: 'https://github.com/meherbhoyar7-lgtm',
  },
];

const CinematicGithub = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [profile, setProfile] = useState({ repos: 35, followers: 4, following: 2, live: false });
  const [repos, setRepos] = useState(FALLBACK_REPOS);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/meherbhoyar7-lgtm'),
          fetch('https://api.github.com/users/meherbhoyar7-lgtm/repos?sort=updated&per_page=4'),
        ]);
        if (uRes.ok) {
          const u = await uRes.json();
          if (mounted && typeof u.public_repos === 'number') {
            setProfile({
              repos: u.public_repos,
              followers: u.followers ?? 4,
              following: u.following ?? 2,
              live: true,
            });
          }
        }
        if (rRes.ok) {
          const rList = await rRes.json();
          if (mounted && Array.isArray(rList) && rList.length > 0) {
            setRepos(
              rList.slice(0, 4).map((item) => ({
                name: item.name,
                language: item.language || 'Code',
                description: item.description || 'Active repository by Meher Bhoyar.',
                html_url: item.html_url,
              }))
            );
          }
        }
      } catch {
        // Keep defaults gracefully if network/rate limit blocks request
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      ref={ref}
      id="github"
      className="cinematic-section"
      style={{ background: 'var(--black-2)' }}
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
            <span className="section-badge">
              <span className="dot" />
              06 · Open Source {profile.live ? '· Live' : ''}
            </span>
            <h2 className="display-lg">
              GitHub <span className="text-gradient">Index.</span>
            </h2>
          </motion.div>

          <MagneticButton strength={0.2}>
            <a
              href="https://github.com/meherbhoyar7-lgtm"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              data-cursor="GitHub"
            >
              @meherbhoyar7-lgtm ↗
            </a>
          </MagneticButton>
        </div>

        {/* Hairline Metrics Strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '2rem',
          borderTop: '1px solid var(--line)',
          borderBottom: '1px solid var(--line)',
          padding: '2.25rem 0',
          marginBottom: '3rem',
        }}>
          {[
            { value: profile.repos, label: 'Public Repositories' },
            { value: profile.followers, label: 'Followers' },
            { value: profile.following, label: 'Following' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem, 3.8vw, 3rem)', color: 'var(--white)', lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--white-muted)', marginTop: '8px' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Repository Index Rows */}
        <div>
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
              whileHover={{ x: 8 }}
              data-cursor="Repo"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px, 0.75fr) minmax(240px, 1.3fr) auto',
                gap: '1rem 2rem',
                alignItems: 'baseline',
                padding: '1.35rem 0',
                borderBottom: '1px solid var(--line)',
                textDecoration: 'none',
                transition: 'border-color 0.3s',
              }}
              className="projects-split-grid"
            >
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--white)' }}>
                {repo.name}
              </span>
              <span style={{ color: 'var(--white-soft)', fontSize: '0.92rem' }}>
                {repo.description}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)', whiteSpace: 'nowrap' }}>
                {repo.language} ↗
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CinematicGithub;
