const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL);

async function getOrSet(key, ttlSeconds, fetcher) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const data = await fetcher();
  await redis.setex(key, ttlSeconds, JSON.stringify(data));
  return data;
}

async function delKeys(pattern) {
  // pattern example: analytics:user:1:*
  const keys = await redis.keys(pattern);
  if (keys.length) await redis.del(...keys);
}

module.exports = { redis, getOrSet, delKeys };
