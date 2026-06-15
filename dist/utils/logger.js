import { config } from '../config/env.js';
const formatMessage = (level, message, context) => {
    const timestamp = new Date().toISOString();
    const contextStr = context ? ` | Context: ${JSON.stringify(context)}` : '';
    return `[${timestamp}] [${level.toUpperCase()}] ${message}${contextStr}`;
};
export const logger = {
    info: (message, context) => {
        console.log(formatMessage('info', message, context));
    },
    warn: (message, context) => {
        console.warn(formatMessage('warn', message, context));
    },
    error: (message, error, context) => {
        const errStack = error instanceof Error ? ` | Stack: ${error.stack}` : error ? ` | Error: ${JSON.stringify(error)}` : '';
        console.error(formatMessage('error', message, context) + errStack);
    },
    debug: (message, context) => {
        if (config.NODE_ENV === 'development') {
            console.log(formatMessage('debug', message, context));
        }
    }
};
