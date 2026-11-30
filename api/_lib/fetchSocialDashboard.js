// Server-side digital identity & coding telemetry aggregator.
// Safe for Vercel Serverless Functions and Vite dev/preview middleware.
// Never exposes credentials or secrets to the browser.

const PROFILES = {
  leetcode: {
    username: 'realmeher',
    url: 'https://leetcode.com/u/realmeher/',
  },
  codechef: {
    username: 'kl2500031378',
    url: 'https://www.codechef.com/users/kl2500031378',
  },
  instagram: {
    username: 'realmeherbhoyar.28',
    url: 'https://www.instagram.com/realmeherbhoyar.28/',
  },
  linkedin: {
    slug: 'meher-bhoyar-0947b0240',
    url: 'https://www.linkedin.com/in/meher-bhoyar-0947b0240/',
  },
};

const CACHE_TTL_MS = 15 * 60 * 1000;
const STALE_TTL_MS = 6 * 60 * 60 * 1000;
const MIN_REFRESH_INTERVAL_MS = 30 * 1000;

let memoryCache = {
  data: null,
  fetchedAt: 0,
};

function decodeHtmlEntities(str = '') {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      try {
        return String.fromCodePoint(parseInt(hex, 16));
      } catch {
        return '';
      }
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      try {
        return String.fromCodePoint(parseInt(dec, 10));
      } catch {
        return '';
      }
    });
}

function parseIntClean(str) {
  if (typeof str === 'number' && Number.isFinite(str)) return str;
  const n = parseInt(String(str || '').replace(/,/g, '').trim(), 10);
  return Number.isFinite(n) ? n : null;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchImageAsDataUri(url) {
  if (!url) return null;
  try {
    const res = await fetchWithTimeout(
      url,
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
      6000
    );
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || 'image/jpeg';
    if (!ct.startsWith('image/')) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength === 0 || buf.byteLength > 150000) return null;
    return `data:${ct.split(';')[0]};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

async function fetchLeetCode() {
  const query = `
    query getUserProfileData($username: String!, $limit: Int!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
          userAvatar
          realName
        }
        languageProblemCount {
          languageName
          problemsSolved
        }
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
          totalSubmissionNum {
            difficulty
            count
            submissions
          }
        }
        userCalendar {
          activeYears
          streak
          totalActiveDays
          submissionCalendar
        }
      }
      allQuestionsCount {
        difficulty
        count
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
        totalParticipants
        topPercentage
      }
      userContestRankingHistory(username: $username) {
        attended
        rating
        ranking
        contest {
          title
          startTime
        }
      }
      recentAcSubmissionList(username: $username, limit: $limit) {
        id
        title
        titleSlug
        timestamp
        lang
      }
    }
  `;

  try {
    const res = await fetchWithTimeout(
      'https://leetcode.com/graphql',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0',
          Referer: 'https://leetcode.com/',
        },
        body: JSON.stringify({
          query,
          variables: { username: PROFILES.leetcode.username, limit: 6 },
        }),
      },
      9000
    );

    if (!res.ok) {
      throw new Error(`LeetCode GraphQL HTTP ${res.status}`);
    }

    const payload = await res.json();
    const d = payload?.data;
    if (!d?.matchedUser) {
      throw new Error('LeetCode profile not returned');
    }

    const acMap = {};
    const acSubsMap = {};
    for (const row of d.matchedUser.submitStats?.acSubmissionNum || []) {
      acMap[row.difficulty] = row.count;
      acSubsMap[row.difficulty] = row.submissions;
    }

    const totalSubsMap = {};
    for (const row of d.matchedUser.submitStats?.totalSubmissionNum || []) {
      totalSubsMap[row.difficulty] = row.submissions;
    }

    const allQuestions = {};
    for (const row of d.allQuestionsCount || []) {
      allQuestions[row.difficulty] = row.count;
    }

    const acAllSubs = acSubsMap.All || 0;
    const totAllSubs = totalSubsMap.All || 0;
    const acceptanceRate =
      totAllSubs > 0 ? Number(((acAllSubs / totAllSubs) * 100).toFixed(1)) : null;

    let calendarMap = {};
    try {
      calendarMap = JSON.parse(d.matchedUser.userCalendar?.submissionCalendar || '{}');
    } catch {
      calendarMap = {};
    }

    const contestHistory = (d.userContestRankingHistory || [])
      .filter((item) => item?.attended && Number.isFinite(item?.rating))
      .map((item) => ({
        title: item.contest?.title || 'Contest',
        startTime: item.contest?.startTime || 0,
        rating: Math.round(item.rating),
        rawRating: Number(item.rating.toFixed(2)),
        ranking: item.ranking || null,
      }))
      .sort((a, b) => a.startTime - b.startTime);

    const contestRanking = d.userContestRanking
      ? {
          rating: Math.round(d.userContestRanking.rating),
          rawRating: Number(d.userContestRanking.rating.toFixed(2)),
          attendedContestsCount: d.userContestRanking.attendedContestsCount,
          globalRanking: d.userContestRanking.globalRanking,
          totalParticipants: d.userContestRanking.totalParticipants,
          topPercentage: Number(d.userContestRanking.topPercentage?.toFixed(2)),
        }
      : null;

    const avatarDataUri = await fetchImageAsDataUri(d.matchedUser.profile?.userAvatar);

    return {
      status: 'live',
      source: 'LeetCode Public GraphQL',
      username: d.matchedUser.username,
      profileUrl: PROFILES.leetcode.url,
      avatar: avatarDataUri || d.matchedUser.profile?.userAvatar || null,
      ranking: d.matchedUser.profile?.ranking || null,
      solved: {
        all: acMap.All ?? 0,
        easy: acMap.Easy ?? 0,
        medium: acMap.Medium ?? 0,
        hard: acMap.Hard ?? 0,
      },
      totals: {
        all: allQuestions.All ?? null,
        easy: allQuestions.Easy ?? null,
        medium: allQuestions.Medium ?? null,
        hard: allQuestions.Hard ?? null,
      },
      acceptanceRate,
      submissions: {
        accepted: acAllSubs,
        total: totAllSubs,
      },
      calendar: {
        streak: d.matchedUser.userCalendar?.streak ?? 0,
        totalActiveDays: d.matchedUser.userCalendar?.totalActiveDays ?? 0,
        activeYears: d.matchedUser.userCalendar?.activeYears || [],
        submissionCalendar: calendarMap,
      },
      languages: (d.matchedUser.languageProblemCount || [])
        .slice()
        .sort((a, b) => b.problemsSolved - a.problemsSolved),
      contest: contestRanking,
      contestHistory,
      recentAccepted: (d.recentAcSubmissionList || []).slice(0, 6),
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    return {
      status: 'unavailable',
      source: 'unavailable',
      username: PROFILES.leetcode.username,
      profileUrl: PROFILES.leetcode.url,
      error: error?.message || 'Unable to load LeetCode statistics',
      updatedAt: new Date().toISOString(),
    };
  }
}

async function fetchCodeChef() {
  try {
    const res = await fetchWithTimeout(
      PROFILES.codechef.url,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml',
        },
      },
      9000
    );

    if (!res.ok) {
      throw new Error(`CodeChef HTTP ${res.status}`);
    }

    const html = await res.text();
    if (!html || html.includes('Just a moment...') || html.includes('cf-turnstile')) {
      throw new Error('CodeChef public page currently gated');
    }

    const ratingMatch = html.match(/<div class="rating-number">\s*([0-9]+)/i);
    const currentRating = ratingMatch ? parseIntClean(ratingMatch[1]) : null;
    if (currentRating === null) {
      throw new Error('CodeChef rating field unavailable');
    }

    const divMatch = html.match(/<div class="rating-header[\s\S]*?\((Div\s*\d+)\)/i);
    const division = divMatch ? divMatch[1].replace(/\s+/g, ' ').trim() : null;

    const starBox = html.match(/<div class="rating-star">([\s\S]*?)<\/div>/i);
    const stars = starBox
      ? (starBox[1].match(/&#9733;|★/g) || []).length
      : null;

    const highestMatch = html.match(/Highest Rating\s*([0-9]+)/i);
    const highestRating = highestMatch ? parseIntClean(highestMatch[1]) : null;

    const globalRankMatch = html.match(
      /<a[^>]+href="\/ratings\/all"[^>]*>\s*<strong>\s*([0-9,]+|Inactive)\s*<\/strong>/i
    );
    const countryRankMatch = html.match(
      /filterBy=Country[^>]*>\s*<strong>\s*([0-9,]+|Inactive)\s*<\/strong>/i
    );

    const globalRank = globalRankMatch ? parseIntClean(globalRankMatch[1]) : null;
    const countryRank = countryRankMatch ? parseIntClean(countryRankMatch[1]) : null;

    const solvedMatch = html.match(/Total Problems Solved:\s*([0-9,]+)/i);
    const problemsSolved = solvedMatch ? parseIntClean(solvedMatch[1]) : null;

    let rawHistory = [];
    const drupalMatch = html.match(/jQuery\.extend\(Drupal\.settings,\s*(\{[\s\S]*?\})\);/);
    if (drupalMatch) {
      try {
        const ds = JSON.parse(drupalMatch[1]);
        rawHistory = ds?.date_versus_rating?.all || [];
      } catch {
        rawHistory = [];
      }
    }
    if (rawHistory.length === 0) {
      const allRatingMatch = html.match(/var\s+all_rating\s*=\s*(\[[\s\S]*?\]);/);
      if (allRatingMatch) {
        try {
          rawHistory = JSON.parse(allRatingMatch[1]);
        } catch {
          rawHistory = [];
        }
      }
    }

    const ratingHistory = rawHistory
      .filter((entry) => entry && entry.rating !== undefined)
      .map((entry) => ({
        code: entry.code || '',
        name: entry.name || entry.code || 'Contest',
        rating: parseIntClean(entry.rating),
        rank: parseIntClean(entry.rank),
        date: entry.end_date || '',
        color: entry.color || '#3b82f6',
      }))
      .filter((entry) => entry.rating !== null);

    return {
      status: 'live',
      source: 'CodeChef Public Profile',
      username: PROFILES.codechef.username,
      profileUrl: PROFILES.codechef.url,
      currentRating,
      highestRating,
      stars,
      division,
      globalRank,
      countryRank,
      country: 'India',
      problemsSolved,
      contestsCount: ratingHistory.length || null,
      ratingHistory,
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    return {
      status: 'unavailable',
      source: 'unavailable',
      username: PROFILES.codechef.username,
      profileUrl: PROFILES.codechef.url,
      error: error?.message || 'Unable to load CodeChef statistics',
      updatedAt: new Date().toISOString(),
    };
  }
}

async function fetchInstagram() {
  // Tier 1: Official Instagram Graph API when server-side env credentials exist
  const igToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (igToken) {
    try {
      const igUserId = process.env.INSTAGRAM_IG_USER_ID || 'me';
      const graphUrl = `https://graph.instagram.com/${encodeURIComponent(
        igUserId
      )}?fields=id,username,followers_count,follows_count,media_count,profile_picture_url,biography&access_token=${encodeURIComponent(
        igToken
      )}`;
      const res = await fetchWithTimeout(graphUrl, {}, 8000);
      if (res.ok) {
        const g = await res.json();
        if (g && !g.error && typeof g.followers_count === 'number') {
          const avatarDataUri = await fetchImageAsDataUri(g.profile_picture_url);
          return {
            status: 'live',
            source: 'Instagram Graph API',
            username: g.username || PROFILES.instagram.username,
            displayName: 'Meher',
            profileUrl: PROFILES.instagram.url,
            avatar: avatarDataUri || g.profile_picture_url || null,
            bio: g.biography || null,
            statsAvailable: true,
            followers: g.followers_count,
            following: g.follows_count ?? null,
            posts: g.media_count ?? null,
            updatedAt: new Date().toISOString(),
          };
        }
      }
    } catch {
      // Fall through cleanly to public metadata check
    }
  }

  // Tier 2: Public OpenGraph metadata when openly accessible without authwall
  try {
    const res = await fetchWithTimeout(
      PROFILES.instagram.url,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          Accept: 'text/html',
        },
      },
      8000
    );

    if (!res.ok || (res.url && res.url.includes('/accounts/login'))) {
      throw new Error(`Instagram public access limited (${res.status})`);
    }

    const html = await res.text();
    const ogDesc = html.match(/<meta\s+property="og:description"\s+content="([^"]+)"/i);
    const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i);
    const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
    const metaDesc = html.match(/<meta\s+content="([^"]+)"\s+name="description"/i);

    const descText = ogDesc ? decodeHtmlEntities(ogDesc[1]) : '';
    const countsMatch = descText.match(
      /([\d,]+)\s+Followers,\s*([\d,]+)\s+Following,\s*([\d,]+)\s+Posts/i
    );

    if (!countsMatch) {
      throw new Error('Instagram public statistics unavailable without browser session or Graph API');
    }

    const titleText = ogTitle ? decodeHtmlEntities(ogTitle[1]) : '';
    const nameMatch = titleText.match(/^(.+?)\s*\(@/);
    const bioMatch = metaDesc
      ? decodeHtmlEntities(metaDesc[1]).match(/on Instagram:\s*"([\s\S]*)"/)
      : null;

    const imgUrl = ogImage ? decodeHtmlEntities(ogImage[1]) : null;
    const avatarDataUri = await fetchImageAsDataUri(imgUrl);

    return {
      status: 'live',
      source: 'Instagram Public Metadata',
      username: PROFILES.instagram.username,
      displayName: nameMatch ? nameMatch[1].trim() : 'Meher',
      profileUrl: PROFILES.instagram.url,
      avatar: avatarDataUri || null,
      bio: bioMatch ? bioMatch[1].trim() : null,
      statsAvailable: true,
      followers: parseIntClean(countsMatch[1]),
      following: parseIntClean(countsMatch[2]),
      posts: parseIntClean(countsMatch[3]),
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    return {
      status: 'unavailable',
      source: 'unavailable',
      username: PROFILES.instagram.username,
      displayName: 'Meher',
      profileUrl: PROFILES.instagram.url,
      avatar: null,
      bio: null,
      statsAvailable: false,
      followers: null,
      following: null,
      posts: null,
      error: error?.message || 'Instagram public stats restricted',
      updatedAt: new Date().toISOString(),
    };
  }
}

async function fetchLinkedIn() {
  // Tier 1: Official LinkedIn OpenID Connect API if server OAuth token is provided
  const liToken = process.env.LINKEDIN_ACCESS_TOKEN;
  if (liToken) {
    try {
      const res = await fetchWithTimeout(
        'https://api.linkedin.com/v2/userinfo',
        {
          headers: {
            Authorization: `Bearer ${liToken}`,
          },
        },
        7000
      );
      if (res.ok) {
        const u = await res.json();
        const avatarDataUri = await fetchImageAsDataUri(u.picture);
        return {
          status: 'live',
          source: 'LinkedIn OpenID Connect',
          profileUrl: PROFILES.linkedin.url,
          name: u.name || 'Meher Bhoyar',
          avatar: avatarDataUri || null,
          connectionsAvailable: false,
          connections: null,
          followers: null,
          updatedAt: new Date().toISOString(),
        };
      }
    } catch {
      // Fallback safely without scraping LinkedIn authwall
    }
  }

  // LinkedIn denies unauthenticated fetches (HTTP 999) and restricts connections via OAuth.
  // Return verified status marker so frontend pairs with Meher's verified portfolio/resume identity.
  return {
    status: 'verified-portfolio',
    source: 'Portfolio & Resume Verified',
    profileUrl: PROFILES.linkedin.url,
    name: 'Meher Bhoyar',
    connectionsAvailable: false,
    connections: null,
    followers: null,
    note: 'LinkedIn restricts public connection/follower scraping; showing verified portfolio identity.',
    updatedAt: new Date().toISOString(),
  };
}

export async function getSocialDashboardData({ forceRefresh = false } = {}) {
  const now = Date.now();
  const cacheAge = now - memoryCache.fetchedAt;

  if (!forceRefresh && memoryCache.data && cacheAge < CACHE_TTL_MS) {
    return {
      ...memoryCache.data,
      cache: {
        hit: true,
        ageSeconds: Math.round(cacheAge / 1000),
      },
    };
  }

  if (forceRefresh && memoryCache.data && cacheAge < MIN_REFRESH_INTERVAL_MS) {
    return {
      ...memoryCache.data,
      cache: {
        hit: true,
        rateLimited: true,
        retryAfterSeconds: Math.ceil((MIN_REFRESH_INTERVAL_MS - cacheAge) / 1000),
        ageSeconds: Math.round(cacheAge / 1000),
      },
    };
  }

  const [leetcodeFresh, codechefFresh, instagramFresh, linkedinFresh] =
    await Promise.all([
      fetchLeetCode(),
      fetchCodeChef(),
      fetchInstagram(),
      fetchLinkedIn(),
    ]);

  const prev = memoryCache.data?.platforms;
  const pickFreshOrStale = (fresh, oldItem) => {
    if (
      fresh.status === 'unavailable' &&
      oldItem &&
      oldItem.status === 'live' &&
      cacheAge < STALE_TTL_MS
    ) {
      return {
        ...oldItem,
        status: 'cached',
        staleFallback: true,
      };
    }
    return fresh;
  };

  const result = {
    generatedAt: new Date().toISOString(),
    cache: {
      hit: false,
      ageSeconds: 0,
    },
    platforms: {
      leetcode: pickFreshOrStale(leetcodeFresh, prev?.leetcode),
      codechef: pickFreshOrStale(codechefFresh, prev?.codechef),
      instagram: pickFreshOrStale(instagramFresh, prev?.instagram),
      linkedin: linkedinFresh,
    },
  };

  memoryCache = {
    data: result,
    fetchedAt: now,
  };

  return result;
}
