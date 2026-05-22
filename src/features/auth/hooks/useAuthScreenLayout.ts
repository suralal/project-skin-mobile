import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

export type AuthScreenLayout = {
  orbTop: number;
  titleTop: number;
  bottomPad: number;
};

/** Vertical rhythm for auth screens (horizontal padding comes from `Screen`). */
export function useAuthScreenLayout(): AuthScreenLayout {
  const { height } = useWindowDimensions();
  return useMemo(() => {
    const orbTop = Math.min(20, Math.max(4, Math.round(height * 0.012)));
    const titleTop = Math.min(24, Math.max(12, Math.round(height * 0.018)));
    const bottomPad = Math.max(32, Math.round(height * 0.04));
    return { orbTop, titleTop, bottomPad };
  }, [height]);
}
