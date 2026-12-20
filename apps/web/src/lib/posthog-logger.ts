import { SeverityNumber, type Logger } from '@opentelemetry/api-logs';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs';

// Dedicated PostHog log exporter (Node runtime only). Only lines emitted through
// `postHogLog` are exported; the app's existing console/logging output is untouched.

type PostHogLogState = { provider: LoggerProvider; logger: Logger } | null;

const globalState = globalThis as typeof globalThis & {
  __postHogLogState?: PostHogLogState;
  __postHogLogInitialized?: boolean;
};

function init(): PostHogLogState {
  if (globalState.__postHogLogInitialized) return globalState.__postHogLogState ?? null;
  globalState.__postHogLogInitialized = true;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, '');
  const missing = !token ? 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN' : !host ? 'NEXT_PUBLIC_POSTHOG_HOST' : null;
  if (missing || !token || !host) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    globalState.__postHogLogState = null;
    return null;
  }

  try {
    const provider = new LoggerProvider({
      resource: resourceFromAttributes({ 'service.name': 'trifusion-web' }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }),
        }),
      ],
    });
    const state = { provider, logger: provider.getLogger('trifusion-web') };
    globalState.__postHogLogState = state;

    // Flush buffered lines at shutdown only; never block startup or requests on delivery.
    process.once('beforeExit', () => {
      void provider.shutdown().catch(() => {});
    });
    return state;
  } catch {
    globalState.__postHogLogState = null;
    return null;
  }
}

type Attributes = Record<string, string | number | boolean>;

function emit(severityNumber: SeverityNumber, severityText: string, body: string, attributes?: Attributes) {
  try {
    init()?.logger.emit({ body, severityNumber, severityText, attributes });
  } catch {
    // Logging must never break the app
  }
}

export const postHogLog = {
  info: (body: string, attributes?: Attributes) => emit(SeverityNumber.INFO, 'INFO', body, attributes),
  warn: (body: string, attributes?: Attributes) => emit(SeverityNumber.WARN, 'WARN', body, attributes),
  error: (body: string, attributes?: Attributes) => emit(SeverityNumber.ERROR, 'ERROR', body, attributes),
};
