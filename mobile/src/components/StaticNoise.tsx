import React, { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface StaticNoiseProps extends ViewProps {
  visible?: boolean;
  intensity?: number; // 0-1
}

/**
 * StaticNoise - Animated static noise effect for loading states
 * Creates a flickering black and white noise animation
 */
export function StaticNoise({
  visible = true,
  intensity = 0.7,
  style,
  ...props
}: StaticNoiseProps) {
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      opacity.value = withRepeat(
        withTiming(1, {
          duration: 100,
          easing: Easing.linear,
        }),
        -1,
        true
      );
    } else {
      opacity.value = 0;
    }
  }, [visible, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value * intensity,
  }));

  if (!visible) return null;

  return (
    <Animated.View
      className="absolute inset-0 bg-black pointer-events-none z-40"
      style={[
        animatedStyle,
        {
          // Create noise pattern
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(255, 255, 255, 0.1) 35px,
              rgba(255, 255, 255, 0.1) 70px
            )
          `,
        },
        style,
      ]}
      {...props}
    >
      {/* Create random noise blocks */}
      {Array.from({ length: 20 }).map((_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute' as const,
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            top: (Math.random() * 100) as any,
            left: (Math.random() * 100) as any,
            backgroundColor: Math.random() > 0.5 ? 'white' : 'black',
            opacity: Math.random() * 0.3,
          }}
        />
      ))}
    </Animated.View>
  );
}
