import { Text as RNText, type StyleProp, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { colors, typography } from '@/core/theme/tokens';

type Variant = 'h1' | 'h2' | 'body' | 'caption';

type TextProps = RNTextProps & {
  variant?: Variant;
  color?: string;
  style?: StyleProp<TextStyle>;
};

export function Text({ variant = 'body', color = colors.text, style, ...rest }: TextProps) {
  const base = typography[variant];
  return <RNText style={[{ color, ...base }, style]} {...rest} />;
}
