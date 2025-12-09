import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@vercel/kv';

// NOTE: To make this truly persistent in production, you must link a Vercel KV (Redis) database
// to your Vercel project. This code automatically detects if KV credentials exist.
// If not, it falls back to an in-memory counter (which resets on cold starts/deployments).

let memoryCounter = 0;
const memoryLogs: any[] = [];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const payload = req.body;
  
  if (!payload || !payload.id) {
    return res.status(400).json({ success: false, message: 'Invalid payload' });
  }

  try {
    let totalVisits = 0;

    // Check if Vercel KV is configured
    if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
      const kv = createClient({
        url: process.env.KV_REST_API_URL,
        token: process.env.KV_REST_API_TOKEN,
      });

      // Transaction-like approach:
      // 1. Push log to a list
      // 2. Increment global counter
      await kv.lpush('visit_logs', JSON.stringify(payload));
      totalVisits = await kv.incr('visit_counter');
    } else {
      // Fallback: In-Memory Storage (Non-persistent)
      // Useful for local testing or demos without DB setup
      console.warn('Vercel KV not configured. Using in-memory storage.');
      memoryCounter++;
      memoryLogs.push(payload);
      totalVisits = memoryCounter;
    }

    // Success response
    return res.status(200).json({
      success: true,
      totalVisits: totalVisits
    });

  } catch (error) {
    console.error('Database Error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Internal Server Error',
      error: String(error)
    });
  }
}
