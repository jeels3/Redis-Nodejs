/**
 * Wraps Express controller handlers to catch async errors and pass them to the next error middleware.
 */
export const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
