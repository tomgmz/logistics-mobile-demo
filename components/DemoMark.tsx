import { Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

/**
 * Panel demo build only (EXPO_PUBLIC_DEMO_MODE=1, eas.json "demo" profile):
 * a small "Demo · sample data" mark at the top of every screen so the demo app
 * is never mistaken for the real one. Touches pass through it.
 */
export const IS_DEMO = process.env.EXPO_PUBLIC_DEMO_MODE === '1'

/** The seed's panel demo drivers (seed-scenarios.mjs --e2e --demo). */
export type DemoDriverKey = 'demodriver001' | 'demodriver002'
export const DEMO_DRIVERS: { value: DemoDriverKey; label: string }[] = [
  { value: 'demodriver001', label: 'Juan Dela Cruz (main driver)' },
  { value: 'demodriver002', label: 'Pedro Santos (second driver)' },
]

export function DemoMark() {
  const insets = useSafeAreaInsets()
  if (!IS_DEMO) return null
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', top: insets.top, left: 0, right: 0, alignItems: 'center', zIndex: 1000, elevation: 1000 }}
    >
      <View style={{ backgroundColor: 'rgba(255,234,0,0.85)', borderBottomLeftRadius: 8, borderBottomRightRadius: 8, paddingHorizontal: 10, paddingVertical: 2 }}>
        <Text style={{ color: 'rgba(0,0,0,0.85)', fontSize: 10, fontWeight: '700', letterSpacing: 1.2 }}>
          DEMO · SAMPLE DATA
        </Text>
      </View>
    </View>
  )
}
