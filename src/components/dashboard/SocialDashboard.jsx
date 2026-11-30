import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Clock } from 'lucide-react';
import LeetCodeCard from './LeetCodeCard';
import CodeChefCard from './CodeChefCard';
import LinkedInCard from './LinkedInCard';
import InstagramCard from './InstagramCard';
import { fetchSocialDashboard, getCachedDashboardSync } from '../../services/socialDashboardClient';

const FILTER_TABS = [
  { id: 'all', label: 'All Profiles (4)' },
  { id: 'coding', label: 'Competitive Coding (2)' },
  { id: 'social', label: 'Social Identity (2)' },
];

const SocialDashboard = ({ compact = false }) => {
  const [payload, setPayload] = useState(() => getCachedDashboardSync());
  const [isLoading, setIsLoading] = useState(() => !getCachedDashboardSync());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [notice, setNotice] = useState('');

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    const res = await fetchSocialDashboard({ forceRefresh: true });
    setPayload(res);
    setIsLoading(false);
    setIsRefreshing(false);

    if (res?.cache?.rateLimited) {
      setNotice(`Cached cleanly · refresh available in ${res.cache.retryAfterSeconds}s`);
    } else if (res?.endpointUnavailable) {
      setNotice('Live telemetry endpoint unreachable right now');
    } else {
      setNotice('Telemetry updated');
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchSocialDashboard({ forceRefresh: false }).then((res) => {
      if (!active) return;
      setPayload(res);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const platforms = payload?.platforms || {};
  const showCoding = filter === 'all' || filter === 'coding';
  const showSocial = filter === 'all' || filter === 'social';

  const lcSolved = platforms.leetcode?.status !== 'unavailable' ? platforms.leetcode?.solved?.all : null;
  const ccSolved = platforms.codechef?.status !== 'unavailable' ? platforms.codechef?.problemsSolved : null;
  const combinedProblems =
    typeof lcSolved === 'number' && typeof ccSolved === 'number' ? lcSolved + ccSolved : null;

  const updatedLabel = payload?.generatedAt
    ? new Date(payload.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : null;

  return (
    <section
      id="profiles"
      data-surface="light"
      className={compact ? '' : 'cinematic-section'}
      style={{
        background: compact ? 'transparent' : 'var(--silver)',
        color: 'var(--ink)',
        position: 'relative',
        paddingTop: compact ? '2rem' : undefined,
        paddingBottom: compact ? '2rem' : undefined,
      }}
    >
      <div className={compact ? '' : 'section-container'}>
        {/* Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '2.25rem',
          }}
        >
          <div>
            <span className="badge-light">
              <span className="dot" />
              07 · Digital Identity & Coding Telemetry
            </span>
            <h2 className="display-lg" style={{ color: 'var(--ink)', marginBottom: '0.65rem' }}>
              Live Profiles &{' '}
              <span className="serif-italic text-gradient">Coding Analytics.</span>
            </h2>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.98rem', lineHeight: 1.65, maxWidth: '58ch', margin: 0 }}>
              Real problem-solving telemetry, contest progressions, and verified profile cards across LeetCode, CodeChef, LinkedIn, and Instagram—right inside the portfolio.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              data-cursor="Refresh"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '100px',
                background: 'var(--navy)',
                color: '#f7f7fa',
                border: '1px solid var(--navy)',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.04em',
                cursor: isRefreshing ? 'wait' : 'pointer',
                opacity: isRefreshing ? 0.78 : 1,
                transition: 'transform 0.25s, background 0.25s',
              }}
              onMouseEnter={(e) => {
                if (!isRefreshing) e.currentTarget.style.background = 'var(--blue)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--navy)';
              }}
            >
              <RefreshCw
                size={13}
                style={{
                  animation: isRefreshing ? 'spin 0.9s linear infinite' : 'none',
                }}
              />
              {isRefreshing ? 'Refreshing…' : 'Refresh Telemetry'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-muted)' }}>
              {updatedLabel && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={11} />
                  Updated {updatedLabel}
                </span>
              )}
              {notice && <span style={{ color: 'var(--blue)' }}>· {notice}</span>}
            </div>
          </div>
        </motion.div>

        {/* Controls & Live Summary Strip */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          paddingBottom: '1.5rem',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--line-light)',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  data-cursor="Filter"
                  style={{
                    padding: '8px 16px',
                    borderRadius: '100px',
                    border: `1px solid ${active ? 'var(--navy)' : 'var(--line-light-strong)'}`,
                    background: active ? 'var(--navy)' : 'rgba(255,255,255,0.45)',
                    color: active ? '#f7f7fa' : 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {combinedProblems !== null && (
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--ink-soft)',
              padding: '6px 14px',
              borderRadius: '100px',
              background: 'rgba(255,255,255,0.55)',
              border: '1px solid var(--line-light)',
            }}>
              Verified Problems Solved (LC + CC):{' '}
              <strong style={{ color: 'var(--ink)' }}>{combinedProblems}</strong>
            </div>
          )}
        </div>

        {/* Competitive Coding Tier (Deep Navy High-Contrast Modules) */}
        {showCoding && (
          <div
            className="dashboard-two-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '1.5rem',
              marginBottom: showSocial ? '1.5rem' : 0,
            }}
          >
            <LeetCodeCard data={platforms.leetcode} isLoading={isLoading} />
            <CodeChefCard data={platforms.codechef} isLoading={isLoading} />
          </div>
        )}

        {/* Social & Professional Identity Tier (Off-White & Warm Ivory Contrast Modules) */}
        {showSocial && (
          <div
            className="dashboard-two-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '1.5rem',
            }}
          >
            <LinkedInCard data={platforms.linkedin} isLoading={isLoading} />
            <InstagramCard data={platforms.instagram} isLoading={isLoading} />
          </div>
        )}
      </div>
    </section>
  );
};

export default SocialDashboard;
