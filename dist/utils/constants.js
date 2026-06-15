export const REDIS_PREFIXES = {
    OTP: 'otp:',
    URL: 'url:',
    RATE_LIMIT: 'rate-limit:'
};
export const CACHE_TTLS = {
    OTP: 300, // 5 minutes
    URL_CACHE: 3600 // 1 hour
};
export const RATE_LIMIT = {
    MAX_REQUESTS: 5,
    WINDOW_SECONDS: 60
};
