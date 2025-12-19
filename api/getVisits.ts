import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from 'redis';

// Create Redis client connection (reused across requests)
let redisClient: ReturnType<typeof createClient> | null = null;

async function getRedisClient() {
  if (redisClient) {
    return redisClient;
  }

  if (!process.env.REDIS_URL) {
    return null;
  }

  redisClient = createClient({
    url: process.env.REDIS_URL,
  });

  redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
    redisClient = null; // Reset on error
  });

  await redisClient.connect();
  return redisClient;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    // Check if Redis is configured
    const client = await getRedisClient();
    if (!client) {
      return res.status(503).json({ 
        success: false, 
        message: 'Redis not configured. Please ensure REDIS_URL is set in your Vercel environment variables.',
        debug: {
          hasRedisUrl: !!process.env.REDIS_URL
        }
      });
    }

    // Get total visit count (default to 0 if key doesn't exist)
    const visitCounterValue = await client.get('visit_counter');
    const totalVisits = visitCounterValue !== null ? Number(visitCounterValue) : 0;
    
    // Get all visit logs (limit to last 1000 for performance)
    // Returns empty array if key doesn't exist
    const visitLogsRaw = await client.lRange('visit_logs', 0, 999) || [];
    const visitLogs = visitLogsRaw.map((log: string) => {
      try {
        return JSON.parse(log);
      } catch (e) {
        return null;
      }
    }).filter(Boolean);

    // Calculate statistics
    const deviceStats = visitLogs.reduce((acc: any, log: any) => {
      const device = log.deviceType || 'unknown';
      acc[device] = (acc[device] || 0) + 1;
      return acc;
    }, {});

    // Success response
    return res.status(200).json({
      success: true,
      totalVisits: Number(totalVisits),
      totalLogs: visitLogs.length,
      visitLogs: visitLogs,
      statistics: {
        deviceBreakdown: deviceStats,
      }
    });

  } catch (error) {
    console.error('Database Error:', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ 
      success: false, 
      message: 'Internal Server Error',
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? String(error) : undefined
    });
  }
}

