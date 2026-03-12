import React from 'react';
import { View, Text, GestureResponderEvent, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { RetroText } from './RetroText';

interface ChannelKnobProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  testID?: string;
}

/**
 * ChannelKnob - Animated rotary knob using React Native Reanimated
 * Displays numeric value or text labels, used for navigation and controls
 */
export function ChannelKnob({
  value,
  min = 0,
  max = 99,
  onChange,
  label,
  size = 'md',
  testID,
}: ChannelKnobProps) {
  const rotation = useSharedValue(0);

  const sizeConfig = {
    sm: { size: 60, textSize: 'text-sm' as const },
    md: { size: 100, textSize: 'text-lg' as const },
    lg: { size: 140, textSize: 'text-2xl' as const },
  }[size];

  // Calculate rotation based on value
  const calculateRotation = (v: number) => {
    const normalized = (v - min) / (max - min);
    return normalized * 270 - 135; // 270 degree range
  };

  const handleKnobPress = (direction: 1 | -1) => {
    const newValue = Math.max(min, Math.min(max, value + direction));
    if (newValue !== value) {
      onChange(newValue);
      rotation.value = withSpring(calculateRotation(newValue), {
        damping: 8,
        mass: 1,
        stiffness: 100,
      });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View className="items-center gap-3" testID={testID}>
      {/* Knob container */}
      <View className="relative items-center justify-center" style={{ width: sizeConfig.size, height: sizeConfig.size }}>
        {/* Outer bezel */}
        <View
          className="rounded-full border-4 border-amber-700 bg-gradient-to-br from-amber-900 to-amber-950 items-center justify-center"
          style={{ width: sizeConfig.size, height: sizeConfig.size }}
        >
          {/* Knob face */}
          <Animated.View
            style={[
              {
                width: sizeConfig.size - 16,
                height: sizeConfig.size - 16,
                borderRadius: (sizeConfig.size - 16) / 2,
              },
              animatedStyle,
            ]}
            className="bg-gradient-to-br from-gray-700 to-black items-center justify-center"
          >
            {/* Tick mark */}
            <View
              className="absolute w-1 h-3 bg-red-600 rounded-full"
              style={{ top: 4 }}
            />
          </Animated.View>
        </View>

        {/* Center value display */}
        <View className="absolute items-center justify-center">
          <RetroText variant="body" color="red" className={sizeConfig.textSize}>
            {value}
          </RetroText>
        </View>
      </View>

      {/* Control buttons */}
      <View className="flex-row gap-3">
        <Pressable
          onPress={() => handleKnobPress(-1)}
          className="bg-amber-700 border border-amber-600 px-3 py-1 rounded active:opacity-70"
        >
          <Text className="text-white font-bold">-</Text>
        </Pressable>
        <Pressable
          onPress={() => handleKnobPress(1)}
          className="bg-amber-700 border border-amber-600 px-3 py-1 rounded active:opacity-70"
        >
          <Text className="text-white font-bold">+</Text>
        </Pressable>
      </View>

      {/* Label */}
      {label ? (
        <RetroText variant="caption" color="amber">
          {label}
        </RetroText>
      ) : null}
    </View>
  );
}
