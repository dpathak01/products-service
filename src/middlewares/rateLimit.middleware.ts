import rateLimit from 'express-rate-limit';

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: (req) => (req.user ? 300 : 100),

  keyGenerator: (req) => {
    if (req.user?.sub) {
      return `user:${req.user.sub}`;
    }

    // req.ip can technically be undefined → force a fallback
    return `ip:${req.ip ?? 'unknown'}`;
  }
});
