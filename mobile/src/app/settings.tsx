import React, { useState, useEffect } from 'react';
import { View, ScrollView, TextInput, Switch, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { RetroText } from '@/components/RetroText';
import { TVFrame } from '@/components/TVFrame';
import { RetroButton } from '@/components/RetroButton';
import { ChannelKnob } from '@/components/ChannelKnob';
import { useSettingsStore } from '@/store/useSettingsStore';
import { AntDesign } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Get all settings
  const aniwatchBaseUrl = useSettingsStore((state) => state.aniwatchBaseUrl);
  const scanlineIntensity = useSettingsStore((state) => state.scanlineIntensity);
  const phosphorColor = useSettingsStore((state) => state.phosphorColor);
  const staticNoiseEnabled = useSettingsStore((state) => state.staticNoiseEnabled);
  const defaultLanguage = useSettingsStore((state) => state.defaultLanguage);
  const videoQuality = useSettingsStore((state) => state.videoQuality);
  const supabaseUrl = useSettingsStore((state) => state.supabaseUrl);
  const supabaseAnonKey = useSettingsStore((state) => state.supabaseAnonKey);
  const supabaseSyncEnabled = useSettingsStore((state) => state.supabaseSyncEnabled);

  // Get setters
  const setAniwatchBaseUrl = useSettingsStore((state) => state.setAniwatchBaseUrl);
  const setScanlineIntensity = useSettingsStore((state) => state.setScanlineIntensity);
  const setPhosphorColor = useSettingsStore((state) => state.setPhosphorColor);
  const setStaticNoiseEnabled = useSettingsStore((state) => state.setStaticNoiseEnabled);
  const setDefaultLanguage = useSettingsStore((state) => state.setDefaultLanguage);
  const setVideoQuality = useSettingsStore((state) => state.setVideoQuality);
  const setSupabaseUrl = useSettingsStore((state) => state.setSupabaseUrl);
  const setSupabaseAnonKey = useSettingsStore((state) => state.setSupabaseAnonKey);
  const setSupabaseSyncEnabled = useSettingsStore((state) => state.setSupabaseSyncEnabled);
  const testConnection = useSettingsStore((state) => state.testConnection);
  const resetToDefaults = useSettingsStore((state) => state.resetToDefaults);

  const handleTestConnection = async () => {
    setTestingConnection(true);
    setConnectionStatus('idle');
    try {
      const success = await testConnection();
      setConnectionStatus(success ? 'success' : 'error');
      if (success) {
        Alert.alert('Success', 'Connected to Aniwatch API');
      } else {
        Alert.alert('Error', 'Failed to connect to Aniwatch API');
      }
    } finally {
      setTestingConnection(false);
    }
  };

  const handleReset = () => {
    Alert.alert('Reset Settings', 'Reset all settings to defaults?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: () => {
          resetToDefaults();
          Alert.alert('Done', 'Settings reset to defaults');
        },
      },
    ]);
  };

  return (
    <TVFrame phosphorColor={phosphorColor} className="relative">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 12, gap: 20 }}>
        {/* Header with back button */}
        <View className="flex-row items-center gap-2 mb-2">
          <Pressable onPress={() => router.back()} className="p-2 active:opacity-70">
            <AntDesign name="arrowleft" size={24} color="#c8860a" />
          </Pressable>
          <RetroText variant="heading" color="amber">
            SETTINGS
          </RetroText>
        </View>

        {/* Streaming API Section */}
        <View className="gap-4 border-t border-amber-700 pt-4">
          <RetroText variant="body" color="amber">
            STREAMING API
          </RetroText>

          <View className="gap-2">
            <RetroText variant="caption" color="amber">
              Aniwatch Base URL
            </RetroText>
            <View className="bg-slate-900 rounded-lg border border-amber-700 overflow-hidden">
              <TextInput
                value={aniwatchBaseUrl}
                onChangeText={setAniwatchBaseUrl}
                placeholder="https://api.aniwatch.me"
                placeholderTextColor="#666"
                className="text-white px-3 py-2 font-mono text-sm"
                style={{ fontFamily: 'monospace' }}
              />
            </View>
          </View>

          {/* Test Connection */}
          <View className="flex-row gap-2 items-center">
            <RetroButton
              buttonStyle="led"
              size="sm"
              variant={
                connectionStatus === 'success'
                  ? 'primary'
                  : connectionStatus === 'error'
                    ? 'danger'
                    : 'secondary'
              }
              onPress={handleTestConnection}
              disabled={testingConnection}
            >
              {testingConnection ? '...' : 'TEST'}
            </RetroButton>
            <RetroText variant="small" color={connectionStatus === 'success' ? 'green' : 'amber'}>
              {connectionStatus === 'success' && 'Connected'}
              {connectionStatus === 'error' && 'Failed'}
              {connectionStatus === 'idle' && '---'}
            </RetroText>
          </View>
        </View>

        {/* Display Section */}
        <View className="gap-4 border-t border-amber-700 pt-4">
          <RetroText variant="body" color="amber">
            DISPLAY
          </RetroText>

          {/* Scanline Intensity */}
          <View className="gap-2">
            <RetroText variant="caption" color="amber">
              Scanline Intensity: {scanlineIntensity.toUpperCase()}
            </RetroText>
            <View className="flex-row gap-2">
              {(['off', 'low', 'high'] as const).map((intensity) => (
                <RetroButton
                  key={intensity}
                  buttonStyle="standard"
                  size="sm"
                  variant={scanlineIntensity === intensity ? 'primary' : 'secondary'}
                  onPress={() => setScanlineIntensity(intensity)}
                >
                  {intensity.toUpperCase()}
                </RetroButton>
              ))}
            </View>
          </View>

          {/* Phosphor Color */}
          <View className="gap-2">
            <RetroText variant="caption" color="amber">
              Phosphor Color: {phosphorColor.toUpperCase()}
            </RetroText>
            <View className="flex-row gap-2">
              {(['amber', 'green', 'white'] as const).map((color) => (
                <RetroButton
                  key={color}
                  buttonStyle="standard"
                  size="sm"
                  variant={phosphorColor === color ? 'primary' : 'secondary'}
                  onPress={() => setPhosphorColor(color)}
                >
                  {color.toUpperCase()}
                </RetroButton>
              ))}
            </View>
          </View>

          {/* Static Noise */}
          <View className="flex-row items-center justify-between">
            <RetroText variant="caption" color="amber">
              Static Noise Effect
            </RetroText>
            <Switch
              value={staticNoiseEnabled}
              onValueChange={setStaticNoiseEnabled}
              trackColor={{ false: '#4a2c00', true: '#c8860a' }}
              thumbColor={staticNoiseEnabled ? '#1a0f00' : '#999'}
            />
          </View>
        </View>

        {/* Playback Section */}
        <View className="gap-4 border-t border-amber-700 pt-4">
          <RetroText variant="body" color="amber">
            PLAYBACK
          </RetroText>

          {/* Default Language */}
          <View className="gap-2">
            <RetroText variant="caption" color="amber">
              Default Language: {defaultLanguage.toUpperCase()}
            </RetroText>
            <View className="flex-row gap-2">
              {(['sub', 'dub'] as const).map((lang) => (
                <RetroButton
                  key={lang}
                  buttonStyle="standard"
                  size="sm"
                  variant={defaultLanguage === lang ? 'primary' : 'secondary'}
                  onPress={() => setDefaultLanguage(lang)}
                >
                  {lang.toUpperCase()}
                </RetroButton>
              ))}
            </View>
          </View>

          {/* Video Quality */}
          <View className="gap-2">
            <RetroText variant="caption" color="amber">
              Video Quality: {videoQuality}
            </RetroText>
            <View className="flex-row gap-2 flex-wrap">
              {(['360p', '480p', '720p', '1080p'] as const).map((quality) => (
                <RetroButton
                  key={quality}
                  buttonStyle="standard"
                  size="sm"
                  variant={videoQuality === quality ? 'primary' : 'secondary'}
                  onPress={() => setVideoQuality(quality)}
                >
                  {quality}
                </RetroButton>
              ))}
            </View>
          </View>
        </View>

        {/* Supabase Section - Coming Soon */}
        <View className="gap-4 border-t border-amber-700 pt-4 opacity-50">
          <RetroText variant="body" color="amber">
            CLOUD SYNC (Coming Soon)
          </RetroText>
          <View className="bg-slate-900 rounded-lg border border-amber-700 p-3">
            <RetroText variant="caption" color="amber">
              Supabase integration will enable cloud sync of your favorites and watch history.
            </RetroText>
          </View>
        </View>

        {/* About Section */}
        <View className="gap-4 border-t border-amber-700 pt-4">
          <RetroText variant="body" color="amber">
            ABOUT
          </RetroText>

          <View className="gap-2">
            <RetroText variant="caption" color="white">
              RetroStream v1.0
            </RetroText>
            <RetroText variant="small" color="amber">
              A retro tube TV anime streaming app
            </RetroText>
          </View>

          <RetroButton
            buttonStyle="standard"
            size="md"
            variant="secondary"
            onPress={handleReset}
            testID="reset-button"
          >
            Reset to Defaults
          </RetroButton>
        </View>
      </ScrollView>
    </TVFrame>
  );
}
