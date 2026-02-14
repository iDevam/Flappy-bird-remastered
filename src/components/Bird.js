import React, { useEffect, useRef, useState } from 'react';
import { Image, StyleSheet, Animated } from 'react-native';
import { IMG } from '../constants/assets';

const BIRD_FRAMES = [IMG.bird0, IMG.bird1, IMG.bird2];

const ROTATION_FACTOR = 3;
const MAX_ROTATION = 30;
const WOBBLE_AMOUNT = 8;

export default function Bird({ y, x, width, height, velocity = 0, isFlying = false }) {
  const rotationAnim = useRef(new Animated.Value(0)).current;
  const wobbleX = useRef(new Animated.Value(0)).current;
  const wobbleY = useRef(new Animated.Value(0)).current;
  const [frameIndex, setFrameIndex] = useState(0);

  const rotation = Math.max(-MAX_ROTATION, Math.min(MAX_ROTATION, velocity * ROTATION_FACTOR));

  useEffect(() => {
    rotationAnim.setValue(rotation);
  }, [rotation, rotationAnim]);

  useEffect(() => {
    if (!isFlying) {
      const fromX = (Math.random() - 0.5) * WOBBLE_AMOUNT;
      const toX = -fromX;
      const fromY = (Math.random() - 0.5) * WOBBLE_AMOUNT;
      const toY = -fromY;

      const wobble = Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(wobbleX, { toValue: toX, duration: 2000, useNativeDriver: true }),
            Animated.timing(wobbleX, { toValue: fromX, duration: 2000, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.timing(wobbleY, { toValue: toY, duration: 2500, useNativeDriver: true }),
            Animated.timing(wobbleY, { toValue: fromY, duration: 2500, useNativeDriver: true }),
          ]),
        ])
      );
      wobble.start();
      return () => wobble.stop();
    } else {
      wobbleX.setValue(0);
      wobbleY.setValue(0);
    }
  }, [isFlying, wobbleX, wobbleY]);

  useEffect(() => {
    if (!isFlying) return;
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % 3);
    }, 100);
    return () => clearInterval(interval);
  }, [isFlying]);

  return (
    <Animated.View
      style={[
        styles.bird,
        {
          left: x - width / 2,
          top: y,
          width,
          height,
          transform: [
            { translateX: wobbleX },
            { translateY: wobbleY },
            {
              rotate: rotationAnim.interpolate({
                inputRange: [-MAX_ROTATION, MAX_ROTATION],
                outputRange: ['-30deg', '30deg'],
              }),
            },
          ],
        },
      ]}
    >
      <Image
        source={BIRD_FRAMES[frameIndex]}
        style={styles.birdImage}
        resizeMode="stretch"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bird: {
    position: 'absolute',
    overflow: 'visible',
  },
  birdImage: {
    width: '100%',
    height: '100%',
  },
});
