import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const rawPath = (req.url || '').replace(/^\/api\/vsegpt\/?/, '').split('?')[0];
  const cleanPath = rawPath.replace(/\/+$/, '');
  const targetUrl = `https://vsegpt.ru{cleanPath}`;
  const apiKey = process.env.VSEGPT_API_KEY || 'sk-or-vis-2706f5-f0e4f917b5adcd11b74bc7d6f46bd5be3898342106e2193fa486ed4f7fd7e731';

  try {
    const response = await fetch(targetUrl, {
      method: req.method || 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
    });

    const contentType = response.headers.get('content-type') || 'application/json';
    res.setHeader('Content-Type', contentType);
    const arrayBuffer = await response.arrayBuffer();
    res.status(response.status).send(Buffer.from(arrayBuffer));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
