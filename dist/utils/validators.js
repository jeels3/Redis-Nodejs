/**
 * Checks if a string conforms to a valid email format.
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
/**
 * Checks if a string is a valid HTTP/HTTPS URL.
 */
export const isValidUrl = (url) => {
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    }
    catch (error) {
        return false;
    }
};
