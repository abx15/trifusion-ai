import type { Instrumentation } from "next"

// Emits a startup line to PostHog Logs. Node runtime only; never awaits delivery.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return

  try {
    const { postHogLog } = await import("./lib/posthog-logger")
    postHogLog.info("web_server_started", {
      node_env: process.env.NODE_ENV ?? "unknown",
    })
  } catch {
    // Log export must never break startup
  }
}

// Reports errors thrown in Server Components, Route Handlers and Server Actions to PostHog.
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
  if (!token) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured")
    }
    return
  }

  try {
    const { PostHog } = await import("posthog-node")
    const posthog = new PostHog(token, {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      flushAt: 1,
      flushInterval: 0,
      requestTimeout: 2000,
      fetchRetryCount: 0,
    })

    // Link the error to the browser's PostHog person when the cookie is present
    let distinctId: string | undefined
    const cookieHeader = request.headers.cookie
    const cookieString = Array.isArray(cookieHeader) ? cookieHeader.join("; ") : cookieHeader
    if (cookieString) {
      const match = cookieString.match(/ph_phc_.*?_posthog=([^;]+)/)
      if (match) {
        try {
          distinctId = JSON.parse(decodeURIComponent(match[1])).distinct_id
        } catch {
          // ignore malformed cookie
        }
      }
    }

    posthog.captureException(err, {
      distinctId,
      properties: {
        path: request.path,
        method: request.method,
        route_path: context.routePath,
        route_type: context.routeType,
        router_kind: context.routerKind,
      },
    })
    await posthog.shutdown(2000)
  } catch {
    // Error reporting must never break the app
  }
}
