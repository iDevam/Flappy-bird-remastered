import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Bird, Pipes, Ground, Background, Numbers } from '../components';
import WaitOverlay from '../components/WaitOverlay';
import GameOverOverlay from '../components/GameOverOverlay';
import { useGameSounds } from '../hooks/useGameSounds';
import {
  GRAVITY,
  FLAP_STRENGTH,
  PIPE_SPEED,
  PIPE_GAP,
  PIPE_WIDTH,
  BIRD_WIDTH,
  BIRD_HEIGHT,
  BIRD_COLLISION_PADDING,
  GAP_LENIENCY,
  GROUND_HEIGHT,
  FRAME_INTERVAL_MS,
} from '../constants/game';
import { GAME_BG } from '../constants/colors';

export default function GameScreen({ onBackToMenu, gameWidth, gameHeight }) {
  const { playFlap, playPoint, playGameOver } = useGameSounds();

  const [gameState, setGameState] = useState('wait');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [birdY, setBirdY] = useState(gameHeight / 2 - BIRD_HEIGHT / 2);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [pipe1X, setPipe1X] = useState(gameWidth + PIPE_WIDTH);
  const [pipe1Y, setPipe1Y] = useState(0);
  const [pipe2X, setPipe2X] = useState(gameWidth + PIPE_WIDTH + gameWidth * 0.55);
  const [pipe2Y, setPipe2Y] = useState(0);
  const [groundOffset, setGroundOffset] = useState(0);

  const velocityRef = useRef(0);
  const passed1Ref = useRef(false);
  const passed2Ref = useRef(false);
  const gameStateRef = useRef('wait');

  const birdX = gameWidth * 0.28;
  gameStateRef.current = gameState;

  const startGame = useCallback(() => {
    setGameState('play');
    setScore(0);
    velocityRef.current = 0;
    passed1Ref.current = false;
    passed2Ref.current = false;
    setBirdY(gameHeight / 2 - BIRD_HEIGHT / 2);
    setBirdVelocity(0);
    setPipe1X(gameWidth + PIPE_WIDTH);
    setPipe1Y((Math.random() - 0.5) * 80);
    setPipe2X(gameWidth + PIPE_WIDTH + gameWidth * 0.55);
    setPipe2Y((Math.random() - 0.5) * 80);
    setGroundOffset(0);
  }, [gameHeight, gameWidth]);

  const handleTap = useCallback(() => {
    if (gameState === 'wait') {
      startGame();
      velocityRef.current = FLAP_STRENGTH;
      playFlap();
    } else if (gameState === 'play') {
      velocityRef.current = FLAP_STRENGTH;
      playFlap();
    }
  }, [gameState, startGame, playFlap]);

  const doGameOver = useCallback((finalScore) => {
    setGameState('gameOver');
    setHighScore((h) => Math.max(h, finalScore));
    playGameOver();
  }, [playGameOver]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'play') return;

    let p1X = gameWidth + PIPE_WIDTH;
    let p1Y = (Math.random() - 0.5) * 80;
    let p2X = gameWidth + PIPE_WIDTH + gameWidth * 0.55;
    let p2Y = (Math.random() - 0.5) * 80;
    let bY = gameHeight / 2 - BIRD_HEIGHT / 2;
    let groundOff = 0;
    let currentScore = 0;

    const interval = setInterval(() => {
      if (gameStateRef.current !== 'play') return;

      // Physics
      bY += velocityRef.current;
      velocityRef.current += GRAVITY;
      setBirdY(bY);
      setBirdVelocity(velocityRef.current);

      // Scroll pipes and ground
      p1X -= PIPE_SPEED;
      p2X -= PIPE_SPEED;
      groundOff = (groundOff + PIPE_SPEED) % 48;
      setPipe1X(p1X);
      setPipe2X(p2X);
      setGroundOffset(groundOff);

      // Scoring
      if (birdX > p1X + PIPE_WIDTH && !passed1Ref.current) {
        passed1Ref.current = true;
        currentScore += 1;
        setScore(currentScore);
        playPoint();
      }
      if (birdX > p2X + PIPE_WIDTH && !passed2Ref.current) {
        passed2Ref.current = true;
        currentScore += 1;
        setScore(currentScore);
        playPoint();
      }

      // Reset pipes when off-screen
      if (p1X < -PIPE_WIDTH) {
        p1Y = (Math.random() - 0.5) * 80;
        p1X = gameWidth + PIPE_WIDTH;
        setPipe1Y(p1Y);
        setPipe1X(p1X);
        passed1Ref.current = false;
      }
      if (p2X < -PIPE_WIDTH) {
        p2Y = (Math.random() - 0.5) * 80;
        p2X = gameWidth + PIPE_WIDTH;
        setPipe2Y(p2Y);
        setPipe2X(p2X);
        passed2Ref.current = false;
      }

      // Collision detection
      const gap1Top = gameHeight / 2 + p1Y - PIPE_GAP / 2;
      const gap1Bottom = gameHeight / 2 + p1Y + PIPE_GAP / 2;
      const gap2Top = gameHeight / 2 + p2Y - PIPE_GAP / 2;
      const gap2Bottom = gameHeight / 2 + p2Y + PIPE_GAP / 2;

      const hitCeiling = bY <= 0;
      const hitGround = bY >= gameHeight - BIRD_HEIGHT - GROUND_HEIGHT;

      const birdLeft = birdX - BIRD_WIDTH / 2 + BIRD_COLLISION_PADDING;
      const birdRight = birdX + BIRD_WIDTH / 2 - BIRD_COLLISION_PADDING;
      const birdTop = bY + BIRD_COLLISION_PADDING;
      const birdBottom = bY + BIRD_HEIGHT - BIRD_COLLISION_PADDING;

      const hitPipe1 =
        birdRight > p1X && birdLeft < p1X + PIPE_WIDTH &&
        (birdTop < gap1Top - GAP_LENIENCY || birdBottom > gap1Bottom + GAP_LENIENCY);
      const hitPipe2 =
        birdRight > p2X && birdLeft < p2X + PIPE_WIDTH &&
        (birdTop < gap2Top - GAP_LENIENCY || birdBottom > gap2Bottom + GAP_LENIENCY);

      if (hitCeiling || hitGround || hitPipe1 || hitPipe2) {
        doGameOver(currentScore);
      }
    }, FRAME_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [gameState, gameWidth, gameHeight, birdX, doGameOver, playPoint]);

  return (
    <Pressable
      style={[styles.container, { width: gameWidth, height: gameHeight }]}
      onPress={handleTap}
    >
      <Background gameWidth={gameWidth} gameHeight={gameHeight} />
      <View style={styles.scoreContainer}>
        <Numbers number={score} />
      </View>

      {gameState === 'wait' && <WaitOverlay />}

      <Bird
        y={birdY}
        x={birdX}
        width={BIRD_WIDTH}
        height={BIRD_HEIGHT}
        velocity={birdVelocity}
        isFlying={gameState === 'play'}
      />
      <Pipes
        pipe1X={pipe1X}
        pipe1Y={pipe1Y}
        pipe2X={pipe2X}
        pipe2Y={pipe2Y}
        gameWidth={gameWidth}
        gameHeight={gameHeight}
        gap={PIPE_GAP}
      />
      <Ground gameWidth={gameWidth} offset={groundOffset} />

      {gameState === 'gameOver' && (
        <GameOverOverlay
          score={score}
          highScore={highScore}
          onPlayAgain={() => setGameState('wait')}
          onMenu={onBackToMenu}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: GAME_BG,
    overflow: 'hidden',
  },
  scoreContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
});
