const { redisClient } = require("../config/redisClient");
const TTL = parseInt(process.env.CACHE_TTL_SECONDS || "60", 10);

const cache =
  (prefix = "") =>
  async (req, res, next) => {
    const key = `${prefix}:${req.originalUrl}`;
    try {
      const cached = await redisClient.get(key);
      if (cached) {
        res.setHeader("X-Cache", "HIT");
        console.log(`[CACHE HIT] ${key}`);
        return res.json(JSON.parse(cached));
      }

      res.setHeader("X-Cache", "MISS");
      console.log(`[CACHE MISS] ${key}`);

      const originalJson = res.json.bind(res);
      res.json = async (body) => {
        await redisClient.setEx(key, TTL, JSON.stringify(body));
        console.log(`[CACHE SET] ${key} cached for ${TTL}s`);
        return originalJson(body);
      };

      next();
    } catch (err) {
      console.error("Cache middleware error:", err);
      next();
    }
  };

module.exports = cache;
