import type { Request, Response, NextFunction } from "express";

// Native ANSI Color Codes
const colors = {
  reset: "\x1b[0m",
  info: "\x1b[36m",    // Cyan
  success: "\x1b[32m", // Green
  warn: "\x1b[33m",    // Yellow
  error: "\x1b[31m",   // Red
  debug: "\x1b[35m",   // Magenta
  method: "\x1b[35m",  // Magenta for HTTP Method
  route: "\x1b[34m",   // Blue for API Route
};

function formatMessage(
  level: string,
  message: string,
  method?: string,
  route?: string
): string {
  const timestamp = new Date().toISOString();
  const routeInfo = method && route 
    ? ` [${colors.method}${method}${colors.reset} ${colors.route}${route}${colors.reset}]` 
    : method 
    ? ` [${colors.method}${method}${colors.reset}]` 
    : "";

  return `[${timestamp}] [${level.toUpperCase()}]${routeInfo}: ${message}`;
}

export const logger = {
  info: (message: string, method?: string, route?: string, ...args: any[]): void => {
    console.log(`${colors.info}${formatMessage("info", message, method, route)}${colors.reset}`, ...args);
  },
  success: (message: string, method?: string, route?: string, ...args: any[]): void => {
    console.log(`${colors.success}${formatMessage("success", message, method, route)}${colors.reset}`, ...args);
  },
  warn: (message: string, method?: string, route?: string, ...args: any[]): void => {
    console.warn(`${colors.warn}${formatMessage("warn", message, method, route)}${colors.reset}`, ...args);
  },
  error: (message: string, method?: string, route?: string, ...args: any[]): void => {
    console.error(`${colors.error}${formatMessage("error", message, method, route)}${colors.reset}`, ...args);
  },
  debug: (message: string, method?: string, route?: string, ...args: any[]): void => {
    console.debug(`${colors.debug}${formatMessage("debug", message, method, route)}${colors.reset}`, ...args);
  },
};

// Express Middleware for automatic HTTP request logging
export const loggerMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    const message = `Completed with status ${res.statusCode} in ${duration}ms`;
    if (res.statusCode >= 400) {
      logger.error(message, req.method, req.originalUrl);
    } else {
      logger.info(message, req.method, req.originalUrl);
    }
  });
  next();
};
