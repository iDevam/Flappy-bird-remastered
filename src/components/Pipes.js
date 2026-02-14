import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PIPE_EDGE, PIPE_CENTER, PIPE_CAP, PIPE_OUTLINE } from '../constants/colors';

const PIPE_WIDTH = 52;
const CAP_HEIGHT = 28;
const CAP_WIDTH = 64;

function PipePair({ x, offsetY, gameHeight, gap }) {
  const topHeight = gameHeight / 2 - gap / 2 + offsetY;
  const bottomTop = gameHeight / 2 + gap / 2 + offsetY;
  const bottomHeight = gameHeight - bottomTop;

  const pipeGradient = [PIPE_EDGE, PIPE_CENTER, PIPE_EDGE];
  const capGradient = [PIPE_EDGE, PIPE_CAP, PIPE_EDGE];
  const gradientProps = {
    start: { x: 0, y: 0.5 },
    end: { x: 1, y: 0.5 },
  };

  return (
    <View style={[styles.pipePair, { left: x }]}>
      {/* Top pipe */}
      <View style={[styles.pipeTop, { height: topHeight }]}>
        <View style={[styles.pipeBody, { height: topHeight - CAP_HEIGHT }]}>
          <View style={styles.pipeOutline}>
            <LinearGradient colors={pipeGradient} {...gradientProps} style={styles.pipeGradient} />
          </View>
        </View>
        <View style={[styles.pipeCap, styles.pipeCapTop]}>
          <View style={styles.capOutline}>
            <LinearGradient colors={capGradient} {...gradientProps} style={styles.capGradient} />
          </View>
        </View>
      </View>

      {/* Bottom pipe */}
      <View style={[styles.pipeBottom, { top: bottomTop, height: bottomHeight }]}>
        <View style={[styles.pipeCap, styles.pipeCapBottom]}>
          <View style={[styles.capOutline, styles.capOutlineBottom]}>
            <LinearGradient colors={capGradient} {...gradientProps} style={styles.capGradient} />
          </View>
        </View>
        <View style={[styles.pipeBody, { height: bottomHeight - CAP_HEIGHT }]}>
          <View style={styles.pipeOutline}>
            <LinearGradient colors={pipeGradient} {...gradientProps} style={styles.pipeGradient} />
          </View>
        </View>
      </View>
    </View>
  );
}

export default function Pipes({ pipe1X, pipe1Y, pipe2X, pipe2Y, gameWidth, gameHeight, gap }) {
  return (
    <>
      <PipePair x={pipe1X} offsetY={pipe1Y} gameHeight={gameHeight} gap={gap} />
      <PipePair x={pipe2X} offsetY={pipe2Y} gameHeight={gameHeight} gap={gap} />
    </>
  );
}

const styles = StyleSheet.create({
  pipePair: {
    position: 'absolute',
    top: 0,
    width: PIPE_WIDTH,
  },
  pipeTop: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  pipeBottom: {
    position: 'absolute',
    left: 0,
  },
  pipeBody: {
    width: PIPE_WIDTH,
  },
  pipeOutline: {
    flex: 1,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: PIPE_OUTLINE,
    overflow: 'hidden',
  },
  pipeGradient: {
    flex: 1,
    width: PIPE_WIDTH - 4,
    marginHorizontal: 2,
    minHeight: 20,
  },
  pipeCap: {
    position: 'absolute',
    left: (PIPE_WIDTH - CAP_WIDTH) / 2,
    width: CAP_WIDTH,
    height: CAP_HEIGHT,
  },
  pipeCapTop: {
    bottom: 0,
  },
  pipeCapBottom: {
    top: 0,
  },
  capOutline: {
    flex: 1,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: PIPE_OUTLINE,
    overflow: 'hidden',
  },
  capOutlineBottom: {
    borderBottomWidth: 0,
    borderTopWidth: 2,
  },
  capGradient: {
    flex: 1,
    width: CAP_WIDTH - 4,
    marginHorizontal: 2,
    minHeight: 10,
  },
});
