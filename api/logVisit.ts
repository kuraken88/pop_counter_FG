import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from 'redis';

// NOTE: This code uses Redis for persistent storage.
// Set REDIS_URL environment variable with your Redis connection string.

let memoryCounter = 0;
const memoryLogs: any[] = [];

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

    // Check if Redis is configured
    const client = await getRedisClient();
    if (client) {
      // Transaction-like approach:
      // 1. Push log to a list
      // 2. Increment global counter
      await client.lPush('visit_logs', JSON.stringify(payload));
      totalVisits = await client.incr('visit_counter');
    } else {
      // Fallback: In-Memory Storage (Non-persistent)
      // Useful for local testing or demos without DB setup
      console.warn('Redis not configured. Using in-memory storage.');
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
