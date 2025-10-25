const { createClient } = require("redis");
const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";

const redisClient = createClient({ url: redisUrl });
redisClient.on("error", (err) => console.error("Redis Error:", err));

const flushKeysByPattern = async (pattern) => {
  const keys = [];
  for await (const key of redisClient.scanIterator({ MATCH: pattern })) {
    keys.push(key);
  }
  if (keys.length > 0) await redisClient.del(keys);
};

module.exports = { redisClient, flushKeysByPattern };
