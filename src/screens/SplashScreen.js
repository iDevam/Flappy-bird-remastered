import React, { useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { GAME_BG } from '../constants/colors';

const SPLASH_DURATION_MS = 500;

export default function SplashScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <Pressable style={styles.container} onPress={onDone} />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GAME_BG,
    width: '100%',
  },
});
