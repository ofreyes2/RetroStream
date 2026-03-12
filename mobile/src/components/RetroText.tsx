import React from 'react';
import { Text, TextProps } from 'react-native';
import { cn } from '@/lib/cn';

export type RetroTextVariant = 'heading' | 'subheading' | 'body' | 'caption' | 'small';
export type RetroTextColor = 'amber' | 'green' | 'white' | 'red';

interface RetroTextProps extends TextProps {
  variant?: RetroTextVariant;
  color?: RetroTextColor;
  children: React.ReactNode;
}

const variantStyles: Record<RetroTextVariant, string> = {
  heading: 'text-4xl font-bold',
  subheading: 'text-2xl font-bold',
  body: 'text-base',
  caption: 'text-sm',
  small: 'text-xs',
};

const colorStyles: Record<RetroTextColor, string> = {
  amber: 'text-amber-600',
  green: 'text-green-500',
  white: 'text-white',
  red: 'text-red-600',
};

/**
 * RetroText - A wrapper component for monospace retro-styled text
 * All text has a monospace font and optional color variants
 */
export function RetroText({
  variant = 'body',
  color = 'amber',
  className,
  style,
  ...props
}: RetroTextProps) {
  // Use a monospace font family via style since Nativewind may not support font-family directly
  const textStyle = {
    fontFamily: 'monospace',
  };

  return (
    <Text
      {...props}
      className={cn(variantStyles[variant], colorStyles[color], 'font-bold', className)}
      style={[style, textStyle]}
    />
  );
}
