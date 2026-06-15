import { config } from '../config/env.js';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

const formatMessage = (level: LogLevel, message: string, context?: any): string => {
  const timestamp = new Date().toISOString();
  const contextStr = context ? ` | Context: ${JSON.stringify(context)}` : '';
  return `[${timestamp}] [${level.toUpperCase()}] ${message}${contextStr}`;
};

export const logger = {
  info: (message: string, context?: any) => {
    console.log(formatMessage('info', message, context));
  },
  warn: (message: string, context?: any) => {
    console.warn(formatMessage('warn', message, context));
  },
  error: (message: string, error?: any, context?: any) => {
    const errStack = error instanceof Error ? ` | Stack: ${error.stack}` : error ? ` | Error: ${JSON.stringify(error)}` : '';
    console.error(formatMessage('error', message, context) + errStack);
  },
  debug: (message: string, context?: any) => {
    if (config.NODE_ENV === 'development') {
      console.log(formatMessage('debug', message, context));
    }
  }
};
