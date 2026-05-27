const isProd = import.meta.env.PROD

export const logger = {
  error(message: string, ...args: unknown[]): void {
    if (!isProd) {
      console.error(`[ERROR] ${message}`, ...args)
    }
    // TODO: 接入监控 SDK（如 Sentry）时在此处上报
    // captureException(args[0] instanceof Error ? args[0] : new Error(message))
  },
  warn(message: string, ...args: unknown[]): void {
    if (!isProd) {
      console.warn(`[WARN] ${message}`, ...args)
    }
  },
}
