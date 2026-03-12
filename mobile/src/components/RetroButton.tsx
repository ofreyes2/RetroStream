import React from 'react';
import { Pressable, PressableProps, Text, View } from 'react-native';
import { cn } from '@/lib/cn';

export type RetroButtonStyle = 'power' | 'led' | 'standard';
export type RetroButtonSize = 'sm' | 'md' | 'lg';

interface RetroButtonProps extends PressableProps {
  children: React.ReactNode;
  buttonStyle?: 'power' | 'led' | 'standard';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'danger';
  testID?: string;
}

const sizeStyles: Record<RetroButtonSize, string> = {
  sm: 'px-3 py-1.5 rounded',
  md: 'px-4 py-2.5 rounded-lg',
  lg: 'px-6 py-3.5 rounded-2xl',
};

const variantStyles: Record<'primary' | 'secondary' | 'danger', string> = {
  primary: 'bg-amber-700 border-2 border-amber-600',
  secondary: 'bg-slate-700 border-2 border-slate-600',
  danger: 'bg-red-700 border-2 border-red-600',
};

/**
 * RetroButton - Styled as physical TV controls
 * Supports power button, LED indicator, and standard button styles
 */
export function RetroButton({
  children,
  buttonStyle = 'standard',
  size = 'md',
  variant = 'primary',
  disabled = false,
  className,
  ...props
}: RetroButtonProps) {
  if (buttonStyle === 'power') {
    return (
      <Pressable
        {...props}
        disabled={disabled}
        className={cn(
          'rounded-full items-center justify-center',
          'active:opacity-75 disabled:opacity-50',
          size === 'sm' && 'w-10 h-10',
          size === 'md' && 'w-14 h-14',
          size === 'lg' && 'w-20 h-20',
          variantStyles[variant],
          className
        )}
      >
        <Text className="text-white font-bold text-center" numberOfLines={1}>
          {children}
        </Text>
      </Pressable>
    );
  }

  if (buttonStyle === 'led') {
    return (
      <View className="items-center gap-1">
        <View
          className={cn(
            'rounded-full',
            size === 'sm' && 'w-3 h-3',
            size === 'md' && 'w-4 h-4',
            size === 'lg' && 'w-5 h-5',
            variant === 'primary' && 'bg-red-600 shadow-lg',
            variant === 'secondary' && 'bg-amber-600 shadow-lg',
            variant === 'danger' && 'bg-red-700 shadow-lg'
          )}
          style={{
            shadowColor: variant === 'primary' ? '#dc2626' : '#b45309',
            shadowOpacity: 0.8,
            shadowRadius: 8,
            elevation: 8,
          }}
        />
        <Pressable
          {...props}
          disabled={disabled}
          className={cn(
            sizeStyles[size],
            variantStyles[variant],
            'active:opacity-75 disabled:opacity-50',
            className
          )}
        >
          <Text className="text-white font-bold text-xs text-center">{children}</Text>
        </Pressable>
      </View>
    );
  }

  // Standard button
  return (
    <Pressable
      {...props}
      disabled={disabled}
      className={cn(
        sizeStyles[size],
        variantStyles[variant],
        'active:opacity-75 disabled:opacity-50',
        className
      )}
    >
      <Text className="text-white font-bold text-center">{children}</Text>
    </Pressable>
  );
}
