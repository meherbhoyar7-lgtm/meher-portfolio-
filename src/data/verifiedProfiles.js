// Verified identity metadata sourced strictly from Meher Bhoyar's resume & portfolio.
// Dynamic statistics default to null when automated live endpoints are unavailable — never fabricated.
// If any external platform blocks automated server requests on a static host, the owner may
// fill in optional verifiedManualStats below and set enabled: true for explicit attribution.

export const VERIFIED_PROFILES = {
  linkedin: {
    name: 'Meher Bhoyar',
    handle: 'meher-bhoyar-0947b0240',
    url: 'https://www.linkedin.com/in/meher-bhoyar-0947b0240/',
    avatar: '/assets/meher-polo.jpg',
    location: 'Vijayawada, India',
    headline: 'B.Tech CSE (Honors) · KL University (9.73 CGPA)',
    summary:
      'Building reactive distributed systems, full-stack React applications, and ethical machine learning workflows while leading campus tech communities.',
    highlights: [
      { role: 'Google Student Ambassador', org: 'Google · Apr 2026 — Present' },
      { role: 'Campus Ambassador', org: 'E-Cell, IIT Bombay · Jun 2026 — Present' },
      { role: 'SIH 2025 & 2026 Qualifier', org: 'Smart India Hackathon' },
      { role: 'Active Member', org: 'MyBharat · Govt. of India' },
    ],
    // Leave null unless explicitly populated from verified LinkedIn export or OpenID Connect API
    manualVerifiedStats: {
      enabled: false,
      connections: null,
      followers: null,
      lastVerified: null,
    },
  },
  instagram: {
    username: 'realmeherbhoyar.28',
    displayName: 'Meher',
    url: 'https://www.instagram.com/realmeherbhoyar.28/',
    fallbackAvatar: '/assets/meher-hero.jpg',
    // Set enabled: true with verified counts only if deploying without live Graph API / OpenGraph access
    manualVerifiedStats: {
      enabled: false,
      followers: null,
      following: null,
      posts: null,
      bio: null,
      lastVerified: null,
    },
  },
  leetcode: {
    username: 'realmeher',
    url: 'https://leetcode.com/u/realmeher/',
    fallbackAvatar: '/assets/meher-polo.jpg',
    manualVerifiedStats: {
      enabled: false,
      lastVerified: null,
    },
  },
  codechef: {
    username: 'kl2500031378',
    url: 'https://www.codechef.com/users/kl2500031378',
    manualVerifiedStats: {
      enabled: false,
      lastVerified: null,
    },
  },
};
