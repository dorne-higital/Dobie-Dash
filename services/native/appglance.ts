/**
 * AppGlance (live analytics, iPhone only), through the app's own AppGlancePlugin.swift.
 * Separate from Firebase Analytics (`analytics.track`, logic/events.ts): call `glance` right
 * where the thing happens. Fixed lowercase dot.names; metadata holds only small,
 * non-personal values (no ids, names or typed text). Does nothing on the web and in tests,
 * and never throws or blocks.
 */
import { Capacitor, registerPlugin } from '@capacitor/core'

const AppGlance = registerPlugin<{
  track(o: { name: string; metadata?: Record<string, string> }): Promise<void>
}>('AppGlance')

export function glance(name: string, metadata?: Record<string, string | number | boolean>) {
  if (!Capacitor.isNativePlatform()) return
  const m = metadata && Object.fromEntries(Object.entries(metadata).map(([k, v]) => [k, String(v)]))
  AppGlance.track({ name, metadata: m }).catch(() => {})
}
