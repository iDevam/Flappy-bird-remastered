import React from 'react';
import { View, Pressable, StyleSheet, Image } from 'react-native';
import { Bird, Background, Ground } from '../components';
import { IMG } from '../constants/assets';
import { BIRD_WIDTH, BIRD_HEIGHT } from '../constants/game';
import { GAME_BG } from '../constants/colors';

export default function MenuScreen({ onPlay, gameWidth, gameHeight }) {
  const birdX = gameWidth / 2;
  const birdY = gameHeight / 2;

  return (
    <View style={[styles.container, { width: gameWidth, height: gameHeight }]}>
      <Background gameWidth={gameWidth} gameHeight={gameHeight} />
      <Image source={IMG.logo} style={styles.logo} resizeMode="contain" />
      <Bird
        y={birdY}
        x={birdX}
        width={BIRD_WIDTH}
        height={BIRD_HEIGHT}
        velocity={0}
        isFlying={false}
      />
      <Ground gameWidth={gameWidth} offset={0} />
      <View style={styles.menu}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={onPlay}
        >
          <Image source={IMG.playAgain} style={styles.buttonImg} resizeMode="contain" />
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => {}}
        >
          <Image source={IMG.scores} style={styles.buttonImg} resizeMode="contain" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: GAME_BG,
    alignItems: 'center',
    overflow: 'hidden',
  },
  logo: {
    position: 'absolute',
    top: 60,
    width: 300,
    height: 120,
    alignSelf: 'center',
  },
  menu: {
    position: 'absolute',
    bottom: 110,
    flexDirection: 'row',
    gap: 18,
    alignItems: 'center',
  },
  button: {
    padding: 4,
  },
  buttonPressed: {
    opacity: 0.5,
  },
  buttonImg: {
    width: 120,
    height: 40,
  },
});
