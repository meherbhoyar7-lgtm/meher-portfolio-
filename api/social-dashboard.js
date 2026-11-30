import { getSocialDashboardData } from './_lib/fetchSocialDashboard.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const forceRefresh = url.searchParams.get('refresh') === '1';

    const data = await getSocialDashboardData({ forceRefresh });

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      forceRefresh
        ? 'no-store'
        : 'public, max-age=60, s-maxage=900, stale-while-revalidate=3600'
    );
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({
      error: 'Unable to aggregate social and coding telemetry',
      generatedAt: new Date().toISOString(),
    });
  }
}
