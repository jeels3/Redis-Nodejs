export const REDIS_PREFIXES = {
  OTP: 'otp:',
  URL: 'url:',
  RATE_LIMIT: 'rate-limit:'
} as const;

export const CACHE_TTLS = {
  OTP: 300,        // 5 minutes
  URL_CACHE: 3600  // 1 hour
} as const;

export const RATE_LIMIT = {
  MAX_REQUESTS: 5,
  WINDOW_SECONDS: 60
} as const;
