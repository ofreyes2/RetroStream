import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/lib/cn';
import { LinearGradient } from 'expo-linear-gradient';

interface TVFrameProps extends ViewProps {
  children: React.ReactNode;
  phosphorColor?: 'amber' | 'green' | 'white';
}

/**
 * TVFrame - The main CRT TV bezel wrapper
 * Creates the physical appearance of a vintage tube TV with:
 * - Wood-grain background
 * - Rounded rectangle screen area
 * - Inner glow effect
 */
export function TVFrame({
  children,
  phosphorColor = 'amber',
  className,
  style,
  ...props
}: TVFrameProps) {
  const glowColor = {
    amber: '#c8860a',
    green: '#00ff41',
    white: '#ffffff',
  }[phosphorColor];

  return (
    <LinearGradient
      colors={['#3a2419', '#2a1810', '#1a0f00']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className={cn('flex-1 p-6 rounded-3xl border-8 border-amber-900', className)}
      style={[
        {
          borderColor: '#4a2c00',
          shadowColor: glowColor,
          shadowOpacity: 0.3,
          shadowRadius: 20,
          elevation: 15,
        },
        style,
      ]}
      {...props}
    >
      {/* Inner bezel glow */}
      <View
        className="absolute inset-6 rounded-2xl pointer-events-none"
        style={{
          borderWidth: 2,
          borderColor: glowColor,
          opacity: 0.3,
          shadowColor: glowColor,
          shadowOpacity: 0.5,
          shadowRadius: 10,
          elevation: 10,
        }}
      />

      {/* Screen content */}
      <View className="flex-1 rounded-xl overflow-hidden bg-black">{children}</View>
    </LinearGradient>
  );
}
