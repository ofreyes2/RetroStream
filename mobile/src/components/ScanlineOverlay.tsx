import React from 'react';
import { View, ViewProps } from 'react-native';

interface ScanlineOverlayProps extends ViewProps {
  intensity?: 'off' | 'low' | 'high';
}

/**
 * ScanlineOverlay - Creates the classic CRT scanline effect
 * Renders horizontal lines over content with configurable intensity
 */
export function ScanlineOverlay({ intensity = 'high', style, ...props }: ScanlineOverlayProps) {
  if (intensity === 'off') return null;

  const opacityMap = {
    low: 0.05,
    high: 0.15,
  };

  return (
    <View
      pointerEvents="none"
      className="absolute inset-0 z-50"
      style={[
        {
          backgroundColor: 'transparent',
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,opacity) 0px, rgba(0,0,0,opacity) 1px, transparent 1px, transparent 2px)',
        },
        style,
      ]}
      {...props}
    >
      {/* Using SVG-like approach with View repeated lines */}
      {/* This is a CSS approach, but React Native needs different handling */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: opacityMap[intensity],
        }}
      >
        {/* Create scanlines using a pattern */}
        {Array.from({ length: 200 }).map((_, i) => (
          <View
            key={i}
            style={{
              position: 'absolute',
              top: i * 2,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: '#000000',
              opacity: 0.5,
            }}
          />
        ))}
      </View>
    </View>
  );
}
