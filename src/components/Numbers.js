import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const DIGIT_SIZE = 24;

const DIGITS = {
  0: { white: require('../../assets/img/0_big.png'), gold: require('../../assets/img/0_big_gold.png') },
  1: { white: require('../../assets/img/1_big.png'), gold: require('../../assets/img/1_big_gold.png') },
  2: { white: require('../../assets/img/2_big.png'), gold: require('../../assets/img/2_big_gold.png') },
  3: { white: require('../../assets/img/3_big.png'), gold: require('../../assets/img/3_big_gold.png') },
  4: { white: require('../../assets/img/4_big.png'), gold: require('../../assets/img/4_big_gold.png') },
  5: { white: require('../../assets/img/5_big.png'), gold: require('../../assets/img/5_big_gold.png') },
  6: { white: require('../../assets/img/6_big.png'), gold: require('../../assets/img/6_big_gold.png') },
  7: { white: require('../../assets/img/7_big.png'), gold: require('../../assets/img/7_big_gold.png') },
  8: { white: require('../../assets/img/8_big.png'), gold: require('../../assets/img/8_big_gold.png') },
  9: { white: require('../../assets/img/9_big.png'), gold: require('../../assets/img/9_big_gold.png') },
};
const EMPTY = require('../../assets/img/empty_big.png');

function getDigitSource(value, color) {
  if (value < 0 || value > 9) return EMPTY;
  return color === 'gold' ? DIGITS[value].gold : DIGITS[value].white;
}

export default function Numbers({ number, color = 'white', scale = 1, style }) {
  const n = Math.min(9999, Math.max(0, Math.floor(number)));
  const digits = [
    Math.floor(n / 1000) % 10,
    Math.floor(n / 100) % 10,
    Math.floor(n / 10) % 10,
    n % 10,
  ];
  const showLeading = [n >= 1000, n >= 100, n >= 10, true];
  const size = DIGIT_SIZE * scale;

  return (
    <View style={[styles.row, style, { height: size }]}>
      {digits.map((d, i) => (
        <Image
          key={i}
          source={showLeading[i] ? getDigitSource(d, color) : EMPTY}
          style={[styles.digit, { width: size, height: size }]}
          resizeMode="contain"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  digit: {
    marginHorizontal: -2,
  },
});
