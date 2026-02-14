import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { IMG } from '../constants/assets';

export default function WaitOverlay() {
  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <Image source={IMG.getReady} style={styles.getReady} resizeMode="contain" />
      <Image source={IMG.tutorial} style={styles.tutorial} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  getReady: {
    position: 'absolute',
    bottom: '52%',
    width: 180,
    height: 40,
    alignSelf: 'center',
  },
  tutorial: {
    width: 150,
    height: 100,
    alignSelf: 'center',
  },
});
