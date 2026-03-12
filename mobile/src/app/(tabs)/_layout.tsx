import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, Tabs } from 'expo-router';
import { Pressable, View, Text } from 'react-native';

import { useColorScheme } from '@/lib/useColorScheme';
import { useClientOnlyValue } from '@/lib/useClientOnlyValue';
import { RetroText } from '@/components/RetroText';

// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} className="-mb-1" {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colorScheme === 'dark' ? 'white' : 'blue',
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: useClientOnlyValue(false, true),
        tabBarStyle: {
          backgroundColor: '#1a0f00',
          borderTopColor: '#4a2c00',
          borderTopWidth: 2,
          height: 70,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Channel Guide',
          tabBarLabel: ({ focused }) => (
            <View className="items-center gap-1">
              {focused ? (
                <View className="w-2 h-2 bg-red-600 rounded-full" />
              ) : null}
              <RetroText variant="small" color={focused ? 'amber' : 'white'}>
                GUIDE
              </RetroText>
            </View>
          ),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Tune In',
          tabBarLabel: ({ focused }) => (
            <View className="items-center gap-1">
              {focused ? (
                <View className="w-2 h-2 bg-red-600 rounded-full" />
              ) : null}
              <RetroText variant="small" color={focused ? 'amber' : 'white'}>
                TUNE
              </RetroText>
            </View>
          ),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="search" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'My Tapes',
          tabBarLabel: ({ focused }) => (
            <View className="items-center gap-1">
              {focused ? (
                <View className="w-2 h-2 bg-red-600 rounded-full" />
              ) : null}
              <RetroText variant="small" color={focused ? 'amber' : 'white'}>
                TAPES
              </RetroText>
            </View>
          ),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="heart" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarLabel: ({ focused }) => (
            <View className="items-center gap-1">
              {focused ? (
                <View className="w-2 h-2 bg-red-600 rounded-full" />
              ) : null}
              <RetroText variant="small" color={focused ? 'amber' : 'white'}>
                MENU
              </RetroText>
            </View>
          ),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="gear" color={color} />,
        }}
      />
    </Tabs>
  );
}
