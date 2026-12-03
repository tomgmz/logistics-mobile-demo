/**
 * Panel demo build only: where the app talks to.
 *
 * The demo build (eas.json "demo" profile, EXPO_PUBLIC_DEMO_MODE=1) reads its
 * own EXPO_PUBLIC_DEMO_* names. EAS lets the "preview" environment's
 * EXPO_PUBLIC_API_URL / SUPABASE values win over a build profile's values of the
 * same name, so a demo build that reused those names shipped production's
 * addresses (2026-12-03). Names production never sets cannot be overridden.
 */
export const IS_DEMO_BUILD = process.env.EXPO_PUBLIC_DEMO_MODE === '1'

export const API_URL = IS_DEMO_BUILD
  ? process.env.EXPO_PUBLIC_DEMO_API_URL
  : process.env.EXPO_PUBLIC_API_URL

export const SUPABASE_URL = IS_DEMO_BUILD
  ? process.env.EXPO_PUBLIC_DEMO_SUPABASE_URL
  : process.env.EXPO_PUBLIC_SUPABASE_URL

export const SUPABASE_ANON_KEY = IS_DEMO_BUILD
  ? process.env.EXPO_PUBLIC_DEMO_SUPABASE_ANON_KEY
  : process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
