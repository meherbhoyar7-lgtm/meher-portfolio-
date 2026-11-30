import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ChevronDown, ExternalLink, Info } from 'lucide-react';
import { InstagramLogo, StatusPill } from './PlatformLogos';
import AnimatedCounter from './AnimatedCounter';
import { VERIFIED_PROFILES } from '../../data/verifiedProfiles';

const InstagramCard = ({ data, isLoading }) => {
  const [expanded, setExpanded] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const username = data?.username || VERIFIED_PROFILES.instagram.username;
  const displayName = data?.displayName || VERIFIED_PROFILES.instagram.displayName;
  const profileUrl = data?.profileUrl || VERIFIED_PROFILES.instagram.url;
  const statsAvailable = Boolean(data?.statsAvailable && typeof data?.followers === 'number');
  const avatarSrc =
    !avatarFailed && data?.avatar
      ? data.avatar
      : VERIFIED_PROFILES.instagram.fallbackAvatar;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'var(--ivory)',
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
      {/* Subtle Instagram inspired gradient accent line + glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #f58529 0%, #dd2a7b 45%, #8134af 80%, #515bd4 100%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-70px',
          right: '-50px',
          width: '210px',
          height: '210px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(221, 42, 123, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', marginBottom: '1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <InstagramLogo size={24} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)' }}>
              Instagram
            </span>
            <StatusPill
              status={statsAvailable ? (data?.status || 'live') : 'unavailable'}
              source={data?.source}
              dark={false}
            />
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Instagram"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
              borderRadius: '100px',
              background: 'rgba(12, 19, 36, 0.05)',
              border: '1px solid var(--line-light-strong)',
              color: 'var(--ink)',
              textDecoration: 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 500,
              transition: 'all 0.25s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#dd2a7b';
              e.currentTarget.style.background = 'rgba(221, 42, 123, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--line-light-strong)';
              e.currentTarget.style.background = 'rgba(12, 19, 36, 0.05)';
            }}
          >
            Visit @{username}
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Profile Identity Row */}
        {isLoading && !data ? (
          <div style={{ height: '86px', borderRadius: '14px', background: 'rgba(12,19,36,0.06)', animation: 'pulseOpacity 1.5s infinite' }} />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '1.35rem' }}>
            <div style={{
              padding: '2.5px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f58529, #dd2a7b, #8134af, #515bd4)',
              flexShrink: 0,
            }}>
              <div style={{
                padding: '2px',
                borderRadius: '50%',
                background: 'var(--ivory)',
              }}>
                <img
                  src={avatarSrc}
                  alt={`@${username}`}
                  onError={() => setAvatarFailed(true)}
                  style={{
                    width: '62px',
                    height: '62px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink)' }}>
                {displayName}
              </h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#dd2a7b', marginTop: '2px' }}>
                @{username}
              </div>
              {data?.bio && (
                <p style={{
                  color: 'var(--ink-soft)',
                  fontSize: '0.86rem',
                  lineHeight: 1.45,
                  marginTop: '6px',
                  marginBottom: 0,
                  whiteSpace: 'pre-line',
                }}>
                  {data.bio}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Real Stats Grid or Graceful Unavailable State */}
        {statsAvailable ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '10px',
            marginBottom: '1.25rem',
          }}>
            {[
              { label: 'Followers', val: data.followers },
              { label: 'Following', val: data.following },
              { label: 'Posts', val: data.posts },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: '14px 12px',
                  borderRadius: '13px',
                  background: 'var(--offwhite)',
                  border: '1px solid var(--line-light)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 800, color: 'var(--ink)', lineHeight: 1.05 }}>
                  <AnimatedCounter value={stat.val} />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: '5px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            padding: '14px 16px',
            borderRadius: '13px',
            background: 'rgba(12, 19, 36, 0.035)',
            border: '1px dashed var(--line-light-strong)',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
          }}>
            <AlertCircle size={16} color="#dd2a7b" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', lineHeight: 1.55 }}>
              Public Instagram follower, following, and post counts are currently unavailable from this host without an authenticated Graph API session. Profile identity remains verified above.
            </div>
          </div>
        )}
      </div>

      {/* Expandable Retrieval Transparency Panel */}
      <div style={{ position: 'relative', zIndex: 1 }}>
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
            <Info size={13} color="#dd2a7b" />
            {expanded ? 'Hide Data Source Notes' : 'Instagram Data Source & Details'}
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
              <div style={{
                marginTop: '0.85rem',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'var(--offwhite)',
                border: '1px solid var(--line-light)',
                color: 'var(--ink-soft)',
                fontSize: '0.84rem',
                lineHeight: 1.6,
              }}>
                <div><strong>Handle:</strong> @{username}</div>
                <div><strong>Retrieval Method:</strong> {data?.source || 'Unavailable'}</div>
                {data?.updatedAt && (
                  <div><strong>Checked:</strong> {new Date(data.updatedAt).toLocaleString()}</div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

export default InstagramCard;
