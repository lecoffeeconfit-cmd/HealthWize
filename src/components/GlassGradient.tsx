import { LinearGradient } from 'expo-linear-gradient';

import { styles } from '../styles';

type GlassGradientProps = {
  variant?: 'primary' | 'soft' | 'active' | 'danger';
};

const palettes: Record<NonNullable<GlassGradientProps['variant']>, readonly [string, string, string]> = {
  primary: ['#78E6B1', '#74D7F2', '#6E82FF'],
  soft: ['rgba(255, 255, 255, 0.96)', 'rgba(246, 250, 242, 0.94)', 'rgba(235, 249, 245, 0.92)'],
  active: ['#80E8A8', '#5FD7C7', '#6679F8'],
  danger: ['#FFF1F2', '#FFE3E8', '#FFF4DA'],
};

export function GlassGradient({ variant = 'primary' }: GlassGradientProps) {
  return (
    <LinearGradient
      colors={palettes[variant]}
      end={{ x: 1, y: 1 }}
      pointerEvents="none"
      start={{ x: 0, y: 0 }}
      style={styles.glassGradientBackdrop}
    />
  );
}
