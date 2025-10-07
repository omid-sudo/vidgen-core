type LogLevel = "debug" | "info" | "warn" | "error";

const LEVELS: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };
const MIN_LEVEL = (process.env.LOG_LEVEL as LogLevel) || "info";

function formatError(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  return String(error);
}

function log(level: LogLevel, context: string, message: string, data?: unknown) {
  if (LEVELS[level] < LEVELS[MIN_LEVEL]) return;
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    context,
    message,
    ...(data instanceof Error ? { error: formatError(data), stack: data.stack } : data ? { data } : {}),
  };
  const fn = level === "error" ? console.error : level === "warn" ? console.warn : console.log;
  fn(JSON.stringify(entry));
}

export const logger = {
  debug: (ctx: string, msg: string, data?: unknown) => log("debug", ctx, msg, data),
  info: (ctx: string, msg: string, data?: unknown) => log("info", ctx, msg, data),
  warn: (ctx: string, msg: string, data?: unknown) => log("warn", ctx, msg, data),
  error: (ctx: string, msg: string, data?: unknown) => log("error", ctx, msg, data),
};
