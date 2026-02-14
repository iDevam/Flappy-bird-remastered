import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  SKY_COLOR,
  GROUND_COLOR,
  CLOUD_COLOR,
  CLOUD_SHADOW,
  CITY_COLOR,
  CITY_DARK,
} from '../constants/colors';

const CLOUD_SIZES = { small: 24, large: 32 };
const GROUND_HEIGHT = 90;

function Cloud({ x, smaller }) {
  const size = smaller ? CLOUD_SIZES.small : CLOUD_SIZES.large;
  return (
    <View style={[styles.cloud, { left: x - size, width: size * 2 }]}>
      <View style={[styles.cloudBall, { width: size, height: size * 0.7, backgroundColor: CLOUD_COLOR }]} />
      <View style={[styles.cloudBall, { width: size * 1.2, height: size * 0.6, left: size * 0.3, top: -2, backgroundColor: CLOUD_COLOR }]} />
      <View style={[styles.cloudBall, { width: size * 0.8, height: size * 0.5, left: size * 0.6, top: 2, backgroundColor: CLOUD_COLOR }]} />
    </View>
  );
}

const BUILDINGS = [
  [18, 38], [26, 48], [14, 30], [30, 52], [22, 40], [18, 32],
  [34, 56], [20, 42], [16, 34], [24, 44], [28, 46], [12, 26],
];

export default function Background({ gameWidth, gameHeight }) {
  return (
    <View style={[styles.container, { width: gameWidth, height: gameHeight }]}>
      <View style={[styles.sky, { backgroundColor: SKY_COLOR }]} />

      <View style={[styles.cloudRow, { top: gameHeight * 0.25 }]}>
        <Cloud x={gameWidth * 0.1} />
        <Cloud x={gameWidth * 0.5} />
        <Cloud x={gameWidth * 0.75} />
      </View>
      <View style={[styles.cloudRow, { top: gameHeight * 0.35 }]}>
        <Cloud x={gameWidth * 0.25} smaller />
        <Cloud x={gameWidth * 0.65} smaller />
      </View>

      <View style={[styles.city, { bottom: GROUND_HEIGHT, width: gameWidth + 40 }]}>
        {BUILDINGS.map(([w, h], i) => (
          <View key={i} style={[styles.building, { width: w, height: h }]} />
        ))}
      </View>

      <View style={[styles.groundBand, { backgroundColor: GROUND_COLOR, height: GROUND_HEIGHT }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    overflow: 'hidden',
  },
  sky: {
    ...StyleSheet.absoluteFillObject,
  },
  cloudRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
  },
  cloud: {
    position: 'absolute',
    height: 28,
  },
  cloudBall: {
    position: 'absolute',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: CLOUD_SHADOW,
  },
  city: {
    position: 'absolute',
    left: -20,
    height: 60,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  building: {
    backgroundColor: CITY_COLOR,
    borderWidth: 1,
    borderColor: CITY_DARK,
  },
  groundBand: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
