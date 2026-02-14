import React, { useState, useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Text, useWindowDimensions, Dimensions } from 'react-native';
import { useFonts } from 'expo-font';
import { Audio } from 'expo-av';
import SplashScreen from './src/screens/SplashScreen';
import MenuScreen from './src/screens/MenuScreen';
import GameScreen from './src/screens/GameScreen';
import { SOUNDS } from './src/constants/assets';
import { GAME_BG } from './src/constants/colors';

const MIN_GAME_WIDTH = 320;
const MIN_GAME_HEIGHT = 480;

export default function App() {
  const { width: winWidth, height: winHeight } = useWindowDimensions();
  const fallback = Dimensions.get('window');
  const gameWidth = Math.max(winWidth || fallback.width, MIN_GAME_WIDTH);
  const gameHeight = Math.max(winHeight || fallback.height, MIN_GAME_HEIGHT);

  const [fontsLoaded, fontError] = useFonts({
    FlappyBirdy: require('./assets/fonts/FlappyBirdy.ttf'),
  });

  const [screen, setScreen] = useState('splash');
  const [splashVisible, setSplashVisible] = useState(true);
  const swooshSoundRef = useRef(null);

  useEffect(() => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    const loadSwoosh = async () => {
      const { sound } = await Audio.Sound.createAsync(SOUNDS.swoosh);
      swooshSoundRef.current = sound;
    };
    loadSwoosh();
  }, []);

  const handlePlay = () => {
    swooshSoundRef.current?.replayAsync();
    setTimeout(() => setScreen('game'), 100);
  };

  useEffect(() => {
    const timer = setTimeout(() => setSplashVisible(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const handleSplashDone = () => {
    setSplashVisible(false);
    setScreen('menu');
  };

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Loading...</Text>
      </View>
    );
  }

  if (splashVisible) {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <SplashScreen onDone={handleSplashDone} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      {screen === 'menu' && (
        <MenuScreen onPlay={handlePlay} gameWidth={gameWidth} gameHeight={gameHeight} />
      )}
      {screen === 'game' && (
        <GameScreen
          onBackToMenu={() => setScreen('menu')}
          gameWidth={gameWidth}
          gameHeight={gameHeight}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GAME_BG,
  },
  loading: {
    color: '#fff',
    fontSize: 18,
  },
});
