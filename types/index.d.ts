export type Conclusao = { at: number; durationMs: number; isAborted: boolean }

declare module 'claude-code' {
  interface PluginState {
    'data-conclusao': { history: Shaped<Conclusao[]> }
  }
}
