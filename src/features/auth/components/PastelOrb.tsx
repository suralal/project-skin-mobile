import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { pastel, rgbaFromHex } from '@/core/theme/tokens';

type Props = {
  /** Visual diameter of the glow. */
  size?: number;
};

/**
 * Centered soft pastel orb — layered gradients (pink, lavender, baby blue, mint).
 * Blur-like depth without bitmaps; tuned for a white canvas.
 */
export function PastelOrb({ size = 176 }: Props) {
  const outer = size;
  const mid = size * 0.78;
  const core = size * 0.42;
  const midInset = (outer - mid) / 2;
  const coreInset = (outer - core) / 2;

  return (
    <View style={[styles.wrap, { width: outer, height: outer }]}>
      <View
        style={[
          styles.disk,
          {
            width: outer,
            height: outer,
            borderRadius: outer / 2,
            top: 0,
            left: 0,
          },
        ]}>
        <LinearGradient
          colors={[
            rgbaFromHex(pastel.pink, 0.88),
            rgbaFromHex(pastel.lavender, 0.45),
            'rgba(255,255,255,0)',
          ]}
          start={{ x: 0.15, y: 0 }}
          end={{ x: 0.85, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <View
        style={[
          styles.disk,
          {
            width: mid,
            height: mid,
            borderRadius: mid / 2,
            top: midInset,
            left: midInset,
          },
        ]}>
        <LinearGradient
          colors={[
            'rgba(255,255,255,0)',
            rgbaFromHex(pastel.sky, 0.55),
            rgbaFromHex(pastel.mint, 0.5),
          ]}
          start={{ x: 0, y: 0.85 }}
          end={{ x: 1, y: 0.15 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <View
        style={[
          styles.disk,
          {
            width: core,
            height: core,
            borderRadius: core / 2,
            top: coreInset,
            left: coreInset,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: 'rgba(255,255,255,0.65)',
          },
        ]}>
        <LinearGradient
          colors={[
            'rgba(255,255,255,0.55)',
            rgbaFromHex(pastel.lavender, 0.25),
            rgbaFromHex(pastel.mint, 0.2),
          ]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: core / 2 }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'center',
  },
  disk: {
    position: 'absolute',
    overflow: 'hidden',
  },
});
