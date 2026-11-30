import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Flame, Trophy, Code2, Calendar } from 'lucide-react';
import { LeetCodeLogo, StatusPill } from './PlatformLogos';
import AnimatedCounter from './AnimatedCounter';

const DIFF_META = [
  { key: 'easy', label: 'Easy', color: '#22c55e' },
  { key: 'medium', label: 'Medium', color: '#f59e0b' },
  { key: 'hard', label: 'Hard', color: '#ef4444' },
];

function buildHeatmapWeeks(submissionCalendar = {}) {
  const entries = Object.entries(submissionCalendar || {})
    .map(([ts, count]) => ({ ts: Number(ts) * 1000, count: Number(count) }))
    .filter((item) => Number.isFinite(item.ts) && item.ts > 0);

  if (entries.length === 0) return [];

  const latestTs = Math.max(...entries.map((e) => e.ts));
  const endDate = new Date(latestTs);
  endDate.setUTCHours(0, 0, 0, 0);

  const dayMap = {};
  for (const { ts, count } of entries) {
    const key = new Date(ts).toISOString().slice(0, 10);
    dayMap[key] = (dayMap[key] || 0) + count;
  }

  // Build 18 weeks ending at the week of latest recorded activity
  const totalWeeks = 18;
  const endDayOfWeek = endDate.getUTCDay();
  const gridEnd = new Date(endDate);
  gridEnd.setUTCDate(endDate.getUTCDate() + (6 - endDayOfWeek));

  const gridStart = new Date(gridEnd);
  gridStart.setUTCDate(gridEnd.getUTCDate() - totalWeeks * 7 + 1);

  const weeks = [];
  for (let w = 0; w < totalWeeks; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const cellDate = new Date(gridStart);
      cellDate.setUTCDate(gridStart.getUTCDate() + w * 7 + d);
      const iso = cellDate.toISOString().slice(0, 10);
      col.push({
        date: iso,
        count: dayMap[iso] || 0,
        future: cellDate > endDate,
      });
    }
    weeks.push(col);
  }
  return weeks;
}

function heatCellColor(count, future) {
  if (future) return 'transparent';
  if (!count) return 'rgba(247, 247, 250, 0.06)';
  if (count === 1) return 'rgba(34, 197, 94, 0.34)';
  if (count <= 3) return 'rgba(34, 197, 94, 0.58)';
  if (count <= 6) return 'rgba(34, 197, 94, 0.80)';
  return '#4ade80';
}

const LeetCodeCard = ({ data, isLoading }) => {
  const [hoveredDiff, setHoveredDiff] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('contest');
  const [hoveredContest, setHoveredContest] = useState(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const solved = useMemo(() => data?.solved || {}, [data?.solved]);
  const totals = data?.totals || {};
  const contest = data?.contest || null;
  const contestHistory = useMemo(() => data?.contestHistory || [], [data?.contestHistory]);
  const languages = data?.languages || [];
  const recentAccepted = data?.recentAccepted || [];
  const hasStats = data && data.status !== 'unavailable' && typeof solved.all === 'number';

  const heatmapWeeks = useMemo(
    () => buildHeatmapWeeks(data?.calendar?.submissionCalendar),
    [data?.calendar?.submissionCalendar]
  );

  // Donut Ring Math
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const totalSolvedSafe = Math.max(solved.all || 0, 1);
  const segments = useMemo(() => {
    return DIFF_META.map((meta, idx) => {
      const val = solved[meta.key] || 0;
      const frac = hasStats ? val / totalSolvedSafe : 0;
      const len = frac * circumference;
      const precedingLen = DIFF_META.slice(0, idx).reduce(
        (sum, prev) => sum + (hasStats ? ((solved[prev.key] || 0) / totalSolvedSafe) * circumference : 0),
        0
      );
      return { ...meta, val, len, dashOffset: -precedingLen };
    });
  }, [solved, hasStats, totalSolvedSafe, circumference]);

  const activeRingLabel = hoveredDiff
    ? DIFF_META.find((d) => d.key === hoveredDiff)?.label
    : 'Solved';
  const activeRingVal = hoveredDiff ? solved[hoveredDiff] : solved.all;

  // Contest mini-chart geometry
  const contestChart = useMemo(() => {
    if (!contestHistory || contestHistory.length === 0) return null;
    const W = 420;
    const H = 128;
    const padX = 20;
    const padY = 18;
    const ratings = contestHistory.map((c) => c.rating);
    const minR = Math.min(...ratings, 1450) - 30;
    const maxR = Math.max(...ratings, 1700) + 30;
    const span = Math.max(maxR - minR, 40);

    const pts = contestHistory.map((c, idx) => {
      const x =
        contestHistory.length === 1
          ? W / 2
          : padX + (idx / (contestHistory.length - 1)) * (W - padX * 2);
      const y = H - padY - ((c.rating - minR) / span) * (H - padY * 2);
      return { ...c, x, y, idx };
    });

    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${H - padY} L${pts[0].x.toFixed(1)},${H - padY} Z`;
    return { W, H, pts, linePath, areaPath };
  }, [contestHistory]);

  const inspectedContest = hoveredContest || (contestHistory.length ? contestHistory[contestHistory.length - 1] : null);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'linear-gradient(160deg, #0a1020 0%, #101930 100%)',
        color: '#f7f7fa',
        border: '1px solid rgba(247, 247, 250, 0.12)',
        borderRadius: '22px',
        padding: 'clamp(1.35rem, 3vw, 2.15rem)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 24px 64px rgba(6, 9, 20, 0.18)',
      }}
    >
      {/* Subtle amber + electric blue atmospheric sheen */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-80px',
          right: '-60px',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.13) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', marginBottom: '1.6rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'rgba(255, 161, 22, 0.10)',
            border: '1px solid rgba(255, 161, 22, 0.28)',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
          }}>
            {data?.avatar && !avatarFailed ? (
              <img
                src={data.avatar}
                alt="LeetCode @realmeher"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <LeetCodeLogo size={22} />
            )}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
                <LeetCodeLogo size={17} />
                LeetCode
              </span>
              <StatusPill status={data?.status || 'unavailable'} source={data?.source} dark />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(247,247,250,0.56)', marginTop: '3px' }}>
              @{data?.username || 'realmeher'}
              {data?.ranking ? ` · Profile Rank #${data.ranking.toLocaleString('en-US')}` : ''}
            </div>
          </div>
        </div>

        <a
          href={data?.profileUrl || 'https://leetcode.com/u/realmeher/'}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="LeetCode"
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
            e.currentTarget.style.borderColor = '#ffa116';
            e.currentTarget.style.background = 'rgba(255, 161, 22, 0.14)';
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

      {/* Loading Skeleton */}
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
          Live LeetCode telemetry is currently unavailable from the API endpoint. Visit{' '}
          <a href="https://leetcode.com/u/realmeher/" target="_blank" rel="noopener noreferrer" style={{ color: '#ffa116' }}>
            leetcode.com/u/realmeher
          </a>{' '}
          to view verified statistics directly.
        </div>
      ) : (
        <>
          {/* Ring + Difficulty Bars + Key KPI Strip */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: '1.5rem',
            alignItems: 'center',
            marginBottom: '1.6rem',
          }} className="dashboard-ring-grid">
            {/* Multi-Arc Donut Progress Ring */}
            <div style={{ position: 'relative', width: '132px', height: '132px', margin: '0 auto' }}>
              <svg width="132" height="132" viewBox="0 0 132 132" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="rgba(247, 247, 250, 0.08)"
                  strokeWidth="10"
                />
                {segments.map((seg) => (
                  <motion.circle
                    key={seg.key}
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={hoveredDiff === seg.key ? 13 : 10}
                    strokeDasharray={`${seg.len} ${circumference}`}
                    strokeDashoffset={seg.dashOffset}
                    strokeLinecap="butt"
                    initial={{ strokeDasharray: `0 ${circumference}` }}
                    whileInView={{ strokeDasharray: `${seg.len} ${circumference}` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => setHoveredDiff(seg.key)}
                    onMouseLeave={() => setHoveredDiff(null)}
                    style={{ cursor: 'pointer', transition: 'stroke-width 0.2s' }}
                  />
                ))}
              </svg>
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 800, lineHeight: 1 }}>
                  <AnimatedCounter value={activeRingVal} />
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.58)', marginTop: '4px', textTransform: 'uppercase' }}>
                  {activeRingLabel}
                  {totals.all && !hoveredDiff ? ` / ${totals.all}` : ''}
                </span>
              </div>
            </div>

            {/* Difficulty Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {DIFF_META.map((diff) => {
                const count = solved[diff.key] ?? 0;
                const pool = totals[diff.key];
                const pct = pool ? Math.max(2, (count / pool) * 100) : 0;
                const isHov = hoveredDiff === diff.key;

                return (
                  <div
                    key={diff.key}
                    onMouseEnter={() => setHoveredDiff(diff.key)}
                    onMouseLeave={() => setHoveredDiff(null)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '10px',
                      background: isHov ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.025)',
                      border: `1px solid ${isHov ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)'}`,
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: diff.color, fontWeight: 600 }}>
                        {diff.label}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#f7f7fa', fontWeight: 600 }}>
                        {count}
                        <span style={{ color: 'rgba(247,247,250,0.42)', fontWeight: 400 }}>
                          {pool ? ` / ${pool}` : ''}
                        </span>
                      </span>
                    </div>
                    <div style={{ height: '5px', borderRadius: '99px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.min(100, pct)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        style={{ height: '100%', background: diff.color, borderRadius: '99px' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Metric KPI Strip */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '10px',
            marginBottom: '1.5rem',
          }}>
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffa116', fontFamily: 'var(--font-mono)', fontSize: '10px', textTransform: 'uppercase' }}>
                <Trophy size={12} /> Contest Rating
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, marginTop: '4px' }}>
                <AnimatedCounter value={contest?.rating} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.48)' }}>
                {contest?.topPercentage ? `Top ${contest.topPercentage}%` : 'Contest Rating'}
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#60a5fa', textTransform: 'uppercase' }}>
                Global Contest
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, marginTop: '4px' }}>
                <AnimatedCounter value={contest?.globalRanking} prefix="#" />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.48)' }}>
                {contest?.attendedContestsCount ? `${contest.attendedContestsCount} rated finishes` : 'Contests'}
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#4ade80', textTransform: 'uppercase' }}>
                Acceptance
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, marginTop: '4px' }}>
                <AnimatedCounter value={data.acceptanceRate} decimals={1} suffix="%" />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.48)' }}>
                {data?.submissions?.accepted ?? 0} / {data?.submissions?.total ?? 0} AC
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontFamily: 'var(--font-mono)', fontSize: '10px', textTransform: 'uppercase' }}>
                <Flame size={12} /> Activity
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, marginTop: '4px' }}>
                <AnimatedCounter value={data?.calendar?.totalActiveDays} suffix="d" />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.48)' }}>
                {data?.calendar?.streak ? `${data.calendar.streak}d streak` : 'Active days'}
              </div>
            </div>
          </div>

          {/* Interactive Activity Calendar Heatmap */}
          {heatmapWeeks.length > 0 && (
            <div style={{
              padding: '14px 16px',
              borderRadius: '14px',
              background: 'rgba(6, 9, 20, 0.55)',
              border: '1px solid rgba(255,255,255,0.07)',
              marginBottom: '1.25rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(247,247,250,0.68)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  <Calendar size={12} color="#4ade80" />
                  Submission Calendar (18 Weeks)
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: hoveredDay ? '#86efac' : 'rgba(247,247,250,0.45)' }}>
                  {hoveredDay
                    ? `${hoveredDay.date} · ${hoveredDay.count} submission${hoveredDay.count === 1 ? '' : 's'}`
                    : 'Hover cells to inspect dates'}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${heatmapWeeks.length}, minmax(8px, 1fr))`, gap: '4px' }}>
                {heatmapWeeks.map((week, wIdx) => (
                  <div key={wIdx} style={{ display: 'grid', gridTemplateRows: 'repeat(7, 1fr)', gap: '4px' }}>
                    {week.map((cell) => (
                      <div
                        key={cell.date}
                        onMouseEnter={() => !cell.future && setHoveredDay(cell)}
                        onMouseLeave={() => setHoveredDay(null)}
                        title={cell.future ? '' : `${cell.date}: ${cell.count} submissions`}
                        style={{
                          width: '100%',
                          aspectRatio: '1 / 1',
                          borderRadius: '3px',
                          background: heatCellColor(cell.count, cell.future),
                          outline: hoveredDay?.date === cell.date ? '1px solid #f7f7fa' : 'none',
                          transition: 'transform 0.15s',
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expandable Deep Analytics Drawer */}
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
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Code2 size={14} color="#ffa116" />
                {expanded ? 'Hide Contest Curve, Languages & Recent AC' : 'Explore Contest Curve, Languages & Recent AC'}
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
                  <div style={{ paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
                      {[
                        { id: 'contest', label: 'Contest History' },
                        { id: 'langs', label: 'Languages' },
                        { id: 'recent', label: 'Recent AC' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveTab(t.id)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '100px',
                            border: `1px solid ${activeTab === t.id ? '#ffa116' : 'rgba(255,255,255,0.12)'}`,
                            background: activeTab === t.id ? 'rgba(255, 161, 22, 0.16)' : 'transparent',
                            color: activeTab === t.id ? '#fde68a' : 'rgba(247,247,250,0.68)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            cursor: 'pointer',
                          }}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {activeTab === 'contest' && contestChart && (
                      <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(6,9,20,0.55)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                          <span style={{ color: '#f7f7fa', fontWeight: 600 }}>
                            {inspectedContest?.title}
                          </span>
                          <span style={{ color: '#ffa116' }}>
                            Rating {inspectedContest?.rating}
                            {inspectedContest?.ranking ? ` · Rank #${inspectedContest.ranking}` : ''}
                          </span>
                        </div>
                        <svg viewBox={`0 0 ${contestChart.W} ${contestChart.H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
                          <defs>
                            <linearGradient id="lc-area" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#ffa116" stopOpacity="0.34" />
                              <stop offset="100%" stopColor="#ffa116" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          <path d={contestChart.areaPath} fill="url(#lc-area)" />
                          <path d={contestChart.linePath} fill="none" stroke="#ffa116" strokeWidth="2.2" />
                          {contestChart.pts.map((pt) => (
                            <circle
                              key={pt.title}
                              cx={pt.x}
                              cy={pt.y}
                              r={inspectedContest?.title === pt.title ? 5.5 : 3.5}
                              fill={inspectedContest?.title === pt.title ? '#f7f7fa' : '#ffa116'}
                              stroke="#0a1020"
                              strokeWidth="1.5"
                              onMouseEnter={() => setHoveredContest(pt)}
                              style={{ cursor: 'pointer' }}
                            />
                          ))}
                        </svg>
                      </div>
                    )}

                    {activeTab === 'langs' && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {languages.map((lang) => (
                          <div
                            key={lang.languageName}
                            style={{
                              padding: '8px 12px',
                              borderRadius: '10px',
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '12px',
                            }}
                          >
                            <span style={{ color: '#f7f7fa', fontWeight: 600 }}>{lang.languageName}</span>
                            <span style={{ color: '#ffa116', marginLeft: '8px' }}>{lang.problemsSolved} solved</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'recent' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {recentAccepted.map((sub) => (
                          <a
                            key={sub.id}
                            href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '8px 12px',
                              borderRadius: '10px',
                              background: 'rgba(255,255,255,0.03)',
                              border: '1px solid rgba(255,255,255,0.07)',
                              color: '#f7f7fa',
                              textDecoration: 'none',
                              fontSize: '0.86rem',
                            }}
                          >
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub.title}</span>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#4ade80', flexShrink: 0 }}>
                              {sub.lang} · AC ↗
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      )}
    </motion.article>
  );
};

export default LeetCodeCard;
