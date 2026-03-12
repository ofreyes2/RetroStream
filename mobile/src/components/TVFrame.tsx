import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/lib/cn';
import { LinearGradient } from 'expo-linear-gradient';

interface TVFrameProps extends ViewProps {
  children: React.ReactNode;
  phosphorColor?: 'amber' | 'green' | 'white';
}

/**
 * TVFrame - Authentic 1980s/90s CRT TV bezel wrapper
 * Creates the physical appearance of a vintage tube TV with:
 * - Thick wood-grain bezel with layered depth
 * - Pronounced curved corner edges
 * - LED indicator lights (power, signal)
 * - Physical control knobs on bottom bezel
 * - Glowing phosphor screen with rounded corners
 * - Realistic shadow and depth effects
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

  const ledColor = {
    amber: '#ff6b35',
    green: '#00ff41',
    white: '#ffff00',
  }[phosphorColor];

  return (
    <LinearGradient
      colors={['#4a3728', '#3a2819', '#2a1810', '#1a0f08']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className={cn('flex-1 rounded-[2.5rem] border-[14px] relative', className)}
      style={[
        {
          borderColor: '#3a2410',
          shadowColor: '#000000',
          shadowOpacity: 0.8,
          shadowRadius: 30,
          elevation: 20,
        },
        style,
      ]}
      {...props}
    >
      {/* Outer beveled edge - creates depth effect */}
      <View
        className="absolute inset-[2px] rounded-[2.4rem] pointer-events-none"
        style={{
          borderWidth: 2,
          borderColor: '#5a4738',
          opacity: 0.6,
        }}
      />

      {/* Wood grain texture overlay */}
      <View
        className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
        style={{
          backgroundColor: 'rgba(0,0,0,0.15)',
          opacity: 0.2,
        }}
      />

      {/* Inner bezel structure with multiple layers */}
      <View className="flex-1 p-5 flex flex-col">
        {/* Top bezel with power indicator */}
        <View
          className="h-12 flex-row items-center px-4 gap-3"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#2a1810',
          }}
        >
          {/* Power LED indicator */}
          <View
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: ledColor,
              opacity: 0.9,
              shadowColor: ledColor,
              shadowOpacity: 0.8,
              shadowRadius: 4,
              elevation: 8,
            }}
          />

          {/* Signal indicators (3 dots) */}
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: ledColor,
                opacity: 0.5 + (i * 0.15),
                marginLeft: i === 0 ? 0 : -4,
              }}
            />
          ))}
        </View>

        {/* Screen area with rounded corners and glow */}
        <View className="flex-1 relative my-4">
          {/* Glowing border inside the frame */}
          <View
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              borderWidth: 3,
              borderColor: glowColor,
              opacity: 0.4,
              shadowColor: glowColor,
              shadowOpacity: 0.6,
              shadowRadius: 12,
              elevation: 12,
            }}
          />

          {/* Inner vignette shadow */}
          <View
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-40"
            style={{
              backgroundColor: 'rgba(0,0,0,0.3)',
            }}
          />

          {/* Screen content with rounded corners */}
          <View className="flex-1 rounded-2xl overflow-hidden bg-black">
            {children}
          </View>
        </View>

        {/* Bottom bezel with control knobs */}
        <View
          className="h-16 flex-row items-center justify-between px-6"
          style={{
            borderTopWidth: 1,
            borderTopColor: '#2a1810',
          }}
        >
          {/* Left knob */}
          <View className="items-center">
            <View
              className="w-10 h-10 rounded-full border-2 items-center justify-center"
              style={{
                borderColor: '#5a4738',
                backgroundColor: '#3a2419',
                shadowColor: '#000000',
                shadowOpacity: 0.5,
                shadowRadius: 3,
                elevation: 5,
              }}
            >
              {/* Knob indicator line */}
              <View
                style={{
                  width: 2,
                  height: 6,
                  backgroundColor: '#c8860a',
                  borderRadius: 1,
                }}
              />
            </View>
          </View>

          {/* Center label */}
          <View
            className="text-center"
            style={{
              height: 6,
              width: 30,
              backgroundColor: 'rgba(200, 134, 10, 0.3)',
              borderRadius: 2,
            }}
          />

          {/* Right knob */}
          <View className="items-center">
            <View
              className="w-10 h-10 rounded-full border-2 items-center justify-center"
              style={{
                borderColor: '#5a4738',
                backgroundColor: '#3a2419',
                shadowColor: '#000000',
                shadowOpacity: 0.5,
                shadowRadius: 3,
                elevation: 5,
              }}
            >
              {/* Knob indicator line */}
              <View
                style={{
                  width: 2,
                  height: 6,
                  backgroundColor: '#c8860a',
                  borderRadius: 1,
                }}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Screen glass reflection - subtle glossy effect */}
      <View
        className="absolute top-0 left-0 right-0 h-1/3 rounded-t-[2.4rem] pointer-events-none opacity-30"
        style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
        }}
      />

      {/* Corner shadow accents for depth */}
      <View
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}
      />
      <View
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}
      />
    </LinearGradient>
  );
}
