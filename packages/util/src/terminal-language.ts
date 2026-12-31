declare const OPENCODE_DEFAULT_LANG: string | undefined

// The terminal language is independent of the model, server and web interface.
export function terminalLanguage(env: NodeJS.ProcessEnv, fallback?: string) {
  const value = env.OPENCODE_LANG || fallback || env.LC_ALL || env.LC_MESSAGES || env.LANG || "en"
  return /^vi(?:$|[-_.@])/i.test(value.trim()) ? "vi" : "en"
}

export const vietnamese =
  terminalLanguage(process.env, typeof OPENCODE_DEFAULT_LANG === "string" ? OPENCODE_DEFAULT_LANG : undefined) === "vi"
