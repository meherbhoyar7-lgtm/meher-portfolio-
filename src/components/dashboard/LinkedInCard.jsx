import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronDown, ExternalLink, Lock, MapPin, ShieldCheck } from 'lucide-react';
import { LinkedInLogo, StatusPill } from './PlatformLogos';
import AnimatedCounter from './AnimatedCounter';

const LinkedInCard = ({ data, isLoading }) => {
  const [expanded, setExpanded] = useState(false);

  const name = data?.name || 'Meher Bhoyar';
  const headline = data?.headline || 'B.Tech CSE (Honors) · KL University (9.73 CGPA)';
  const location = data?.location || 'Vijayawada, India';
  const avatar = data?.avatar || '/assets/meher-hero.jpg';
  const profileUrl = data?.profileUrl || 'https://www.linkedin.com/in/meher-bhoyar-0947b0240/';
  const highlights = data?.highlights || [];
  const hasCount = data?.connectionsAvailable && typeof data?.connections === 'number';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'var(--offwhite)',
        color: 'var(--ink)',
        border: '1px solid var(--line-light-strong)',
        borderRadius: '22px',
        padding: 'clamp(1.35rem, 3vw, 2.15rem)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(12, 19, 36, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Subtle top corporate sapphire accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #0a66c2 0%, #3b82f6 60%, transparent 100%)',
        }}
      />

      <div>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', marginBottom: '1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <LinkedInLogo size={24} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)' }}>
              LinkedIn
            </span>
            <StatusPill
              status={data?.status || 'verified-portfolio'}
              source={data?.source || 'Portfolio & Resume Verified'}
              dark={false}
            />
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="LinkedIn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
              borderRadius: '100px',
              background: '#0a66c2',
              color: '#ffffff',
              textDecoration: 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 500,
              transition: 'background 0.25s, transform 0.25s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#004182';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#0a66c2';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            View LinkedIn
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Identity Row */}
        {isLoading && !data ? (
          <div style={{ height: '90px', borderRadius: '14px', background: 'rgba(12,19,36,0.06)', animation: 'pulseOpacity 1.5s infinite' }} />
        ) : (
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '1.35rem', flexWrap: 'wrap' }}>
            <img
              src={avatar}
              alt="Meher Bhoyar"
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: '46% 32%',
                border: '2px solid rgba(10, 102, 194, 0.28)',
                flexShrink: 0,
              }}
            />
            <div style={{ minWidth: '200px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700, color: 'var(--ink)' }}>
                  {name}
                </h3>
                <ShieldCheck size={16} color="#0a66c2" aria-label="Verified Identity" />
              </div>
              <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', lineHeight: 1.5, margin: '3px 0 6px' }}>
                {headline}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} />
                  {location}
                </span>
                <span>in/meher-bhoyar-0947b0240</span>
              </div>
            </div>
          </div>
        )}

        {/* Network Telemetry / Honest Availability Row */}
        <div style={{
          padding: '12px 14px',
          borderRadius: '13px',
          background: 'rgba(10, 102, 194, 0.05)',
          border: '1px solid rgba(10, 102, 194, 0.14)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '1.25rem',
        }}>
          {hasCount ? (
            <>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#0a66c2', textTransform: 'uppercase' }}>
                  Verified Network
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700, color: 'var(--ink)' }}>
                  <AnimatedCounter value={data.connections} /> connections
                </div>
              </div>
              {typeof data.followers === 'number' && (
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                    Followers
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)' }}>
                    <AnimatedCounter value={data.followers} />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
              <Lock size={14} color="#0a66c2" style={{ flexShrink: 0 }} />
              <span>
                Connection & follower counts aren't publicly exposed by LinkedIn without Member OAuth — never guessed or fabricated.
              </span>
            </div>
          )}
        </div>

        {/* Highlights Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '8px', marginBottom: '1.15rem' }}>
          {highlights.slice(0, 4).map((item) => (
            <div
              key={item.role}
              style={{
                padding: '10px 12px',
                borderRadius: '11px',
                background: 'rgba(12, 19, 36, 0.03)',
                border: '1px solid var(--line-light)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink)' }}>
                {item.role}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--blue)', marginTop: '2px' }}>
                {item.org}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Summary Drawer */}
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
            background: 'rgba(12, 19, 36, 0.035)',
            border: '1px solid var(--line-light)',
            color: 'var(--ink)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            cursor: 'pointer',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Briefcase size={13} color="#0a66c2" />
            {expanded ? 'Hide Professional Summary' : 'Read Verified Profile Overview'}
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
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <p style={{
                marginTop: '0.85rem',
                marginBottom: 0,
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(12, 19, 36, 0.025)',
                border: '1px solid var(--line-light)',
                color: 'var(--ink-soft)',
                fontSize: '0.88rem',
                lineHeight: 1.65,
              }}>
                {data?.summary}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

export default LinkedInCard;
