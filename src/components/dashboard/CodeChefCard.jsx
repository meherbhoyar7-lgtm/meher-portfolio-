import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronDown, ExternalLink, Globe, MapPin, Star } from 'lucide-react';
import { CodeChefLogo, StatusPill } from './PlatformLogos';
import AnimatedCounter from './AnimatedCounter';

function starTierColor(stars) {
  if (!stars || stars <= 1) return '#94a3b8';
  if (stars === 2) return '#22c55e';
  if (stars === 3) return '#3b82f6';
  if (stars === 4) return '#a855f7';
  if (stars === 5) return '#f59e0b';
  return '#f97316';
}

const CodeChefCard = ({ data, isLoading }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const history = useMemo(() => data?.ratingHistory || [], [data?.ratingHistory]);
  const hasStats = data && data.status !== 'unavailable' && typeof data.currentRating === 'number';
  const tierColor = starTierColor(data?.stars);

  const chart = useMemo(() => {
    if (!history || history.length === 0) return null;
    const W = 440;
    const H = 148;
    const padL = 34;
    const padR = 14;
    const padT = 16;
    const padB = 22;

    const ratings = history.map((h) => h.rating);
    const minVal = Math.min(...ratings, 1000) - 60;
    const maxVal = Math.max(...ratings, 1650) + 60;
    const span = Math.max(maxVal - minVal, 100);

    const pts = history.map((item, idx) => {
      const x =
        history.length === 1
          ? (padL + W - padR) / 2
          : padL + (idx / (history.length - 1)) * (W - padL - padR);
      const y = H - padB - ((item.rating - minVal) / span) * (H - padT - padB);
      return { ...item, x, y, idx };
    });

    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${H - padB} L${pts[0].x.toFixed(1)},${H - padB} Z`;

    const yFor = (r) => H - padB - ((r - minVal) / span) * (H - padT - padB);
    const guides = [1200, 1400, 1600].filter((r) => r >= minVal && r <= maxVal).map((r) => ({ r, y: yFor(r) }));

    return { W, H, pts, linePath, areaPath, guides };
  }, [history]);

  const activePoint =
    hoveredIdx !== null && chart?.pts[hoveredIdx]
      ? chart.pts[hoveredIdx]
      : chart?.pts[chart.pts.length - 1] || null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'linear-gradient(160deg, #0d152a 0%, #131f3b 100%)',
        color: '#f7f7fa',
        border: '1px solid rgba(96, 165, 250, 0.18)',
        borderRadius: '22px',
        padding: 'clamp(1.35rem, 3vw, 2.15rem)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 24px 64px rgba(6, 9, 20, 0.18)',
      }}
    >
      {/* Electric blue studio radial wash */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-80px',
          left: '-40px',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', marginBottom: '1.6rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CodeChefLogo size={42} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
                CodeChef
              </span>
              {typeof data?.stars === 'number' && data.stars > 0 && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    padding: '3px 9px',
                    borderRadius: '100px',
                    background: `${tierColor}22`,
                    border: `1px solid ${tierColor}66`,
                    color: '#f8fafc',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  {Array.from({ length: data.stars }).map((_, idx) => (
                    <Star key={idx} size={10} fill={tierColor} color={tierColor} />
                  ))}
                  <span style={{ marginLeft: '3px' }}>{data.stars}★</span>
                </span>
              )}
              <StatusPill status={data?.status || 'unavailable'} source={data?.source} dark />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(247,247,250,0.58)', marginTop: '3px' }}>
              @{data?.username || 'kl2500031378'}
              {data?.division ? ` · ${data.division}` : ''}
            </div>
          </div>
        </div>

        <a
          href={data?.profileUrl || 'https://www.codechef.com/users/kl2500031378'}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="CodeChef"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 13px',
            borderRadius: '100px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: '#f7f7fa',
            textDecoration: 'none',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            transition: 'border-color 0.25s, background 0.25s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#60a5fa';
            e.currentTarget.style.background = 'rgba(59, 130, 246, 0.16)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          }}
        >
          Profile
          <ExternalLink size={12} />
        </a>
      </div>

      {isLoading && !hasStats ? (
        <div style={{ display: 'grid', gap: '1rem', padding: '1.5rem 0' }}>
          <div style={{ height: '120px', borderRadius: '14px', background: 'rgba(255,255,255,0.05)', animation: 'pulseOpacity 1.5s infinite' }} />
          <div style={{ height: '72px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', animation: 'pulseOpacity 1.5s infinite' }} />
        </div>
      ) : !hasStats ? (
        <div style={{
          padding: '1.75rem',
          borderRadius: '14px',
          border: '1px dashed rgba(247,247,250,0.16)',
          background: 'rgba(255,255,255,0.02)',
          color: 'rgba(247,247,250,0.7)',
          fontSize: '0.92rem',
          lineHeight: 1.65,
        }}>
          Live CodeChef telemetry is currently unavailable. Visit{' '}
          <a href="https://www.codechef.com/users/kl2500031378" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>
            codechef.com/users/kl2500031378
          </a>{' '}
          to view live ratings and rankings directly.
        </div>
      ) : (
        <>
          {/* Hero Rating & Rank Bento */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '10px',
            marginBottom: '1.35rem',
          }}>
            <div style={{ padding: '13px 15px', borderRadius: '13px', background: 'rgba(59,130,246,0.10)', border: '1px solid rgba(96,165,250,0.28)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#93c5fd', textTransform: 'uppercase' }}>
                Current Rating
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, marginTop: '3px', lineHeight: 1.05 }}>
                <AnimatedCounter value={data.currentRating} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.56)', marginTop: '4px' }}>
                {data.highestRating ? `Reported Peak ${data.highestRating}` : 'Official Rating'}
              </div>
            </div>

            <div style={{ padding: '13px 15px', borderRadius: '13px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#60a5fa', textTransform: 'uppercase' }}>
                <Globe size={11} /> Global Rank
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 700, marginTop: '4px', lineHeight: 1.05 }}>
                <AnimatedCounter value={data.globalRank} prefix="#" />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.5)', marginTop: '4px' }}>
                Worldwide Standing
              </div>
            </div>

            <div style={{ padding: '13px 15px', borderRadius: '13px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#34d399', textTransform: 'uppercase' }}>
                <MapPin size={11} /> Country · IN
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 700, marginTop: '4px', lineHeight: 1.05 }}>
                <AnimatedCounter value={data.countryRank} prefix="#" />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.5)', marginTop: '4px' }}>
                India Leaderboard
              </div>
            </div>

            <div style={{ padding: '13px 15px', borderRadius: '13px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#fbbf24', textTransform: 'uppercase' }}>
                <Award size={11} /> Solved & Contests
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 700, marginTop: '4px', lineHeight: 1.05 }}>
                <AnimatedCounter value={data.problemsSolved} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.5)', marginTop: '4px' }}>
                {data.contestsCount ? `${data.contestsCount} rated contests` : 'Problems solved'}
              </div>
            </div>
          </div>

          {/* Interactive Rating Progression Graph */}
          {chart && (
            <div style={{
              padding: '14px 16px',
              borderRadius: '14px',
              background: 'rgba(6, 9, 20, 0.55)',
              border: '1px solid rgba(255,255,255,0.08)',
              marginBottom: '1.25rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#f7f7fa', fontWeight: 600 }}>
                  {activePoint ? activePoint.name : 'Rating Trajectory'}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#60a5fa' }}>
                  {activePoint
                    ? `${activePoint.rating} pts${activePoint.rank ? ` · Rank #${activePoint.rank.toLocaleString('en-US')}` : ''}${activePoint.date ? ` · ${activePoint.date.slice(0, 10)}` : ''}`
                    : `${history.length} Contests`}
                </span>
              </div>

              <svg
                viewBox={`0 0 ${chart.W} ${chart.H}`}
                style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <defs>
                  <linearGradient id="cc-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {chart.guides.map((g) => (
                  <g key={g.r}>
                    <line
                      x1="30"
                      y1={g.y}
                      x2={chart.W - 10}
                      y2={g.y}
                      stroke="rgba(255,255,255,0.07)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="2"
                      y={g.y + 3}
                      fill="rgba(247,247,250,0.38)"
                      fontSize="8.5"
                      fontFamily="var(--font-mono)"
                    >
                      {g.r}
                    </text>
                  </g>
                ))}

                <path d={chart.areaPath} fill="url(#cc-area)" />
                <path d={chart.linePath} fill="none" stroke="#60a5fa" strokeWidth="2.2" />

                {chart.pts.map((pt) => {
                  const isActive = activePoint?.idx === pt.idx;
                  return (
                    <g key={`${pt.code}-${pt.idx}`} onMouseEnter={() => setHoveredIdx(pt.idx)} style={{ cursor: 'pointer' }}>
                      <circle cx={pt.x} cy={pt.y} r="10" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 5 : 2.8}
                        fill={isActive ? '#f7f7fa' : '#60a5fa'}
                        stroke="#0d152a"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Expandable Contest Breakdown */}
          {history.length > 0 && (
            <div>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#f7f7fa',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}
              >
                <span>
                  {expanded ? 'Hide Recent Rated Contests' : `Inspect Recent Contests (${history.length} total)`}
                </span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s',
                  }}
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ display: 'grid', gap: '6px', paddingTop: '0.85rem' }}>
                      {history.slice(-6).reverse().map((c, idx) => (
                        <div
                          key={`${c.code}-${idx}`}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '8px 12px',
                            borderRadius: '10px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            fontSize: '0.86rem',
                          }}
                        >
                          <span style={{ color: '#f7f7fa' }}>{c.name}</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#93c5fd', flexShrink: 0 }}>
                            {c.rating} pts{c.rank ? ` · Rank #${c.rank.toLocaleString('en-US')}` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </>
      )}
    </motion.article>
  );
};

export default CodeChefCard;
