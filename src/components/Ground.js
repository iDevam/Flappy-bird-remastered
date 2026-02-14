import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { IMG } from '../constants/assets';
import { GROUND_COLOR, GROUND_BORDER } from '../constants/colors';

const TILE_WIDTH = 368;
const GROUND_HEIGHT = 90;

export default function Ground({ gameWidth, offset = 0, solidColor = true }) {
  if (solidColor) {
    return (
      <View
        style={[
          styles.ground,
          styles.groundSolid,
          { width: gameWidth + 200, marginLeft: -offset, backgroundColor: GROUND_COLOR },
        ]}
      />
    );
  }

  const tileCount = Math.ceil((gameWidth * 2) / (TILE_WIDTH / 3)) + 2;
  return (
    <View style={[styles.ground, { width: gameWidth + 200, marginLeft: -offset }]}>
      {Array.from({ length: tileCount }).map((_, i) => (
        <Image
          key={i}
          source={IMG.landSprite}
          style={[styles.tile, { left: i * (TILE_WIDTH / 3), width: TILE_WIDTH / 3 }]}
          resizeMode="stretch"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  ground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: GROUND_HEIGHT,
    flexDirection: 'row',
  },
  groundSolid: {
    borderTopWidth: 3,
    borderTopColor: GROUND_BORDER,
  },
  tile: {
    position: 'absolute',
    bottom: 0,
    height: GROUND_HEIGHT,
  },
});
