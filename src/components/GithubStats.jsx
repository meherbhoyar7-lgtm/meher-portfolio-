import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const GithubStats = () => {
  const [stats, setStats] = useState({ repos: 35, followers: 4, following: 2, loading: false });

  useEffect(() => {
    let isMounted = true;
    const fetchStats = async () => {
      try {
        const response = await fetch('https://api.github.com/users/meherbhoyar7-lgtm');
        if (!response.ok) return;
        const data = await response.json();
        if (isMounted && data && typeof data.public_repos === 'number') {
          setStats({
            repos: data.public_repos,
            followers: data.followers ?? 4,
            following: data.following ?? 2,
            loading: false
          });
        }
      } catch {
        // Fallback to default stats if network or rate limit fails
      }
    };

    fetchStats();
    return () => { isMounted = false; };
  }, []);

  return (
    <section className="section" style={{ padding: '4rem 6vw', background: 'var(--bg-black)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
        
        <motion.div 
          whileHover={{ y: -5 }}
          style={{ 
            flex: '1 1 200px', 
            background: 'rgba(255,255,255,0.03)', 
            border: '1px solid var(--line-dark)', 
            padding: '24px', 
            borderRadius: '16px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--cyan)' }}>
            {stats.repos || 0}
          </div>
          <div style={{ color: 'var(--soft)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '8px' }}>
            Public Repositories
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          style={{ 
            flex: '1 1 200px', 
            background: 'rgba(255,255,255,0.03)', 
            border: '1px solid var(--line-dark)', 
            padding: '24px', 
            borderRadius: '16px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--magenta)' }}>
            {stats.followers || 0}
          </div>
          <div style={{ color: 'var(--soft)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '8px' }}>
            GitHub Followers
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          style={{ 
            flex: '1 1 200px', 
            background: 'rgba(255,255,255,0.03)', 
            border: '1px solid var(--line-dark)', 
            padding: '24px', 
            borderRadius: '16px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--violet)' }}>
            {stats.following || 0}
          </div>
          <div style={{ color: 'var(--soft)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '8px' }}>
            Following
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default GithubStats;
