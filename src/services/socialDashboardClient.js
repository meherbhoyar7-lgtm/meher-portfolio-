import { VERIFIED_PROFILES } from '../data/verifiedProfiles';

const STORAGE_KEY = 'meher_social_dashboard_v1';
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

function readClientCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.data || !parsed?.savedAt) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeClientCache(data) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ data, savedAt: Date.now() })
    );
  } catch {
    // Ignore quota/private mode storage errors
  }
}

function buildFallbackPayload(cachedData = null) {
  if (cachedData) {
    return {
      ...cachedData,
      fromClientCache: true,
    };
  }

  const now = new Date().toISOString();
  return {
    generatedAt: now,
    endpointUnavailable: true,
    cache: { hit: false, ageSeconds: 0 },
    platforms: {
      leetcode: {
        status: 'unavailable',
        source: 'unavailable',
        username: VERIFIED_PROFILES.leetcode.username,
        profileUrl: VERIFIED_PROFILES.leetcode.url,
        updatedAt: now,
      },
      codechef: {
        status: 'unavailable',
        source: 'unavailable',
        username: VERIFIED_PROFILES.codechef.username,
        profileUrl: VERIFIED_PROFILES.codechef.url,
        updatedAt: now,
      },
      instagram: {
        status: 'unavailable',
        source: 'unavailable',
        username: VERIFIED_PROFILES.instagram.username,
        displayName: VERIFIED_PROFILES.instagram.displayName,
        profileUrl: VERIFIED_PROFILES.instagram.url,
        statsAvailable: false,
        updatedAt: now,
      },
      linkedin: {
        status: 'verified-portfolio',
        source: 'Portfolio & Resume Verified',
        profileUrl: VERIFIED_PROFILES.linkedin.url,
        name: VERIFIED_PROFILES.linkedin.name,
        connectionsAvailable: false,
        updatedAt: now,
      },
    },
  };
}

function mergeManualOverrides(payload) {
  const next = {
    ...payload,
    platforms: { ...payload.platforms },
  };

  // Optional manually maintained verified Instagram stats if live endpoint unavailable
  const ig = next.platforms.instagram || {};
  const igManual = VERIFIED_PROFILES.instagram.manualVerifiedStats;
  if (
    (!ig.statsAvailable || ig.status === 'unavailable') &&
    igManual.enabled &&
    typeof igManual.followers === 'number'
  ) {
    next.platforms.instagram = {
      ...ig,
      status: 'manual',
      source: 'Verified Manual Snapshot',
      statsAvailable: true,
      followers: igManual.followers,
      following: igManual.following,
      posts: igManual.posts,
      bio: igManual.bio || ig.bio,
      updatedAt: igManual.lastVerified || ig.updatedAt,
    };
  }

  // Merge LinkedIn verified portfolio identity cleanly without inventing connection numbers
  const li = next.platforms.linkedin || {};
  const liManual = VERIFIED_PROFILES.linkedin.manualVerifiedStats;
  next.platforms.linkedin = {
    ...li,
    name: li.name || VERIFIED_PROFILES.linkedin.name,
    headline: VERIFIED_PROFILES.linkedin.headline,
    location: VERIFIED_PROFILES.linkedin.location,
    summary: VERIFIED_PROFILES.linkedin.summary,
    highlights: VERIFIED_PROFILES.linkedin.highlights,
    avatar: li.avatar || VERIFIED_PROFILES.linkedin.avatar,
    profileUrl: VERIFIED_PROFILES.linkedin.url,
    connectionsAvailable:
      li.connectionsAvailable || (liManual.enabled && typeof liManual.connections === 'number'),
    connections:
      li.connections ?? (liManual.enabled ? liManual.connections : null),
    followers:
      li.followers ?? (liManual.enabled ? liManual.followers : null),
  };

  return next;
}

export function getCachedDashboardSync() {
  const cached = readClientCache();
  if (!cached) return null;
  if (Date.now() - cached.savedAt < CLIENT_CACHE_TTL_MS) {
    return mergeManualOverrides({ ...cached.data, fromClientCache: true });
  }
  return null;
}

export async function fetchSocialDashboard({ forceRefresh = false } = {}) {
  const cached = readClientCache();
  if (!forceRefresh && cached && Date.now() - cached.savedAt < CLIENT_CACHE_TTL_MS) {
    return mergeManualOverrides({ ...cached.data, fromClientCache: true });
  }

  try {
    const endpoint = forceRefresh
      ? '/api/social-dashboard?refresh=1'
      : '/api/social-dashboard';
    const res = await fetch(endpoint, {
      headers: { Accept: 'application/json' },
    });

    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Telemetry API returned non-JSON response');
    }

    const data = await res.json();
    if (!data?.platforms) {
      throw new Error('Telemetry payload malformed');
    }

    writeClientCache(data);
    return mergeManualOverrides({ ...data, fromClientCache: false });
  } catch {
    return mergeManualOverrides(buildFallbackPayload(cached?.data || null));
  }
}
