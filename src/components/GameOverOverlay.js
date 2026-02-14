import React from 'react';
import { View, Pressable, Image, StyleSheet } from 'react-native';
import Numbers from './Numbers';
import { IMG } from '../constants/assets';

export default function GameOverOverlay({
  score,
  highScore,
  onPlayAgain,
  onMenu,
}) {
  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <View style={styles.content} onStartShouldSetResponder={() => true}>
        <Image source={IMG.gameOver} style={styles.title} resizeMode="contain" />
        <View style={styles.scoreBoard}>
          <Image source={IMG.scoreBoard} style={styles.scoreBoardImg} resizeMode="contain" />
          <View style={styles.score}>
            <Numbers number={score} scale={0.5} />
          </View>
          <View style={styles.highScore}>
            <Numbers number={highScore} scale={0.5} />
          </View>
        </View>
        <View style={styles.buttons}>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={onPlayAgain}
          >
            <Image source={IMG.playAgain} style={styles.buttonImg} resizeMode="contain" />
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={onMenu}
          >
            <Image source={IMG.scores} style={styles.buttonImg} resizeMode="contain" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  content: {
    alignItems: 'center',
    marginTop: -30,
  },
  title: {
    width: 180,
    height: 40,
    marginBottom: 20,
  },
  scoreBoard: {
    position: 'relative',
    alignItems: 'center',
  },
  scoreBoardImg: {
    width: 276,
    height: 138,
  },
  score: {
    position: 'absolute',
    right: 35,
    top: 40,
  },
  highScore: {
    position: 'absolute',
    right: 35,
    top: 86,
  },
  buttons: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 15,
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
