import { isNotEmpty } from '@typebot.io/lib/utils'
import { guessApiHost } from './guessApiHost'

// Replaced at build time, see rollup.config.js
declare const __EMBED_VERSION__: string

type Phase =
  | 'init'
  | 'render'
  | 'storage'
  | 'start-chat'
  | 'continue-chat'
  | 'uncaught'
  | 'csp'
  | 'script'

type Context = {
  apiHost?: string
  typebotId?: string
  sessionId?: string
  isPreview?: boolean
}

const maxReportsPerPage = 10
const maxMessageLength = 500
const maxStackLength = 4000

const sentReports = new Set<string>()
let context: Context = {}
let areGlobalHandlersInstalled = false

const firstUrlInStack = (stack?: string) =>
  stack?.match(/(https?:\/\/[^\s()]+?)(?:\?[^\s()]*)?:\d+:\d+/)?.[1]

// URL this bundle was loaded from, used to ignore the host page's own errors
const bundleUrl = firstUrlInStack(new Error().stack)

const stripQueryStrings = (text: string) =>
  text.replace(/(https?:\/\/[^\s()?#]+)[?#][^\s():]*/g, '$1')

// JSON parsing errors quote the parsed content, which can be chat data
const parseMessage = (error: unknown) => {
  if (error instanceof SyntaxError) return 'Invalid syntax or JSON'
  if (error instanceof Error) return stripQueryStrings(error.message)
  return typeof error === 'string' ? stripQueryStrings(error) : 'Unknown error'
}

// Only keep the frames: the first lines of a stack repeat the error message
const parseStack = (error: unknown) =>
  error instanceof Error
    ? stripQueryStrings(
        (error.stack ?? '')
          .split('\n')
          .filter((line) => /^\s*at |@.*:\d+:\d+/.test(line))
          .join('\n')
      )
    : undefined

export const setErrorReportContext = (newContext: Context) => {
  context = { ...context, ...newContext }
}

// Must never throw nor reject: it runs while something else already failed
export const reportError = (
  phase: Phase,
  error: unknown,
  { status }: { status?: number } = {}
) => {
  try {
    console.error(error)
    // The browser blocks the storage for this site: expected, the chat works
    if (
      phase === 'storage' &&
      error instanceof DOMException &&
      error.name === 'SecurityError'
    )
      return
    if (context.isPreview || sentReports.size >= maxReportsPerPage) return
    const message = parseMessage(error).slice(0, maxMessageLength)
    const stack = parseStack(error)?.slice(0, maxStackLength)
    // The phase is left out so that an error seen twice is sent once
    const key = `${message}|${stack?.split('\n')[0]}`
    if (sentReports.has(key)) return
    sentReports.add(key)
    const apiHost = isNotEmpty(context.apiHost)
      ? context.apiHost
      : guessApiHost()
    // A text body in no-cors mode avoids a CORS preflight
    fetch(`${apiHost}/api/embed-errors`, {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      keepalive: true,
      body: JSON.stringify({
        phase,
        name: error instanceof Error ? error.name : undefined,
        message,
        stack,
        status,
        typebotId: context.typebotId,
        sessionId: context.sessionId,
        version: __EMBED_VERSION__,
        page: location.origin + location.pathname,
      }),
    }).catch(() => undefined)
  } catch {
    /* empty */
  }
}

const isFromBundle = (error: unknown) =>
  bundleUrl !== undefined &&
  error instanceof Error &&
  (error.stack?.includes(bundleUrl) ?? false)

const parseOrigin = (url?: string) => {
  try {
    return url ? new URL(url, location.href).origin : undefined
  } catch {
    return undefined
  }
}

// Origins the bot needs: the API and the iframes it currently displays
const getBotOrigins = () => [
  parseOrigin(context.apiHost),
  ...Array.from(
    document.querySelectorAll('typebot-standard, typebot-bubble, typebot-popup')
  ).flatMap((element) =>
    Array.from(element.shadowRoot?.querySelectorAll('iframe') ?? []).map(
      (iframe) => parseOrigin(iframe.src)
    )
  ),
]

export const installGlobalErrorHandlers = () => {
  if (areGlobalHandlersInstalled) return
  areGlobalHandlersInstalled = true
  window.addEventListener('error', (event) => {
    if (isFromBundle(event.error)) reportError('uncaught', event.error)
  })
  window.addEventListener('unhandledrejection', (event) => {
    if (isFromBundle(event.reason)) reportError('uncaught', event.reason)
  })
  // The host page's CSP blocks content without raising any error
  document.addEventListener('securitypolicyviolation', (event) => {
    const origin = parseOrigin(event.blockedURI)
    if (event.disposition !== 'enforce' || !origin) return
    if (getBotOrigins().includes(origin))
      reportError(
        'csp',
        `Blocked by the page CSP: ${event.effectiveDirective} ${origin}`
      )
  })
}
