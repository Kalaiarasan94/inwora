import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Dimensions, Animated, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

const FloatingOrb = ({ delay = 0, size = 300, color = "#fbbf24", x = 0, y = 0 }) => {
  const transX = useRef(new Animated.Value(0)).current;
  const transY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0.1)).current;

  useEffect(() => {
    const animate = () => {
      Animated.parallel([
        Animated.loop(
          Animated.sequence([
            Animated.timing(transX, {
              toValue: 40,
              duration: 5000 + delay,
              useNativeDriver: true,
            }),
            Animated.timing(transX, {
              toValue: -40,
              duration: 5000 + delay,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(transY, {
              toValue: 60,
              duration: 7000 + delay,
              useNativeDriver: true,
            }),
            Animated.timing(transY, {
              toValue: -60,
              duration: 7000 + delay,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(opacity, {
              toValue: 0.25,
              duration: 4000 + delay,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0.1,
              duration: 4000 + delay,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    };

    animate();
  }, []);

  return (
    <Animated.View 
      style={[
        styles.orb, 
        { 
          width: size, 
          height: size, 
          left: x, 
          top: y,
          backgroundColor: color,
          borderRadius: size / 2,
          opacity: opacity,
          transform: [
            { translateX: transX },
            { translateY: transY },
            { scale: 1.2 }
          ],
          ...Platform.select({
            web: {
              filter: 'blur(80px)',
            },
          })
        }
      ]} 
    />
  );
};

export const Background3D = () => {
  return (
    <View style={styles.container}>
      <FloatingOrb color="#1e1b4b" size={width * 1.2} x={-width * 0.4} y={-height * 0.1} delay={1000} />
      <FloatingOrb color="#fbbf24" size={width * 0.7} x={width * 0.5} y={height * 0.2} delay={2000} />
      <FloatingOrb color="#312e81" size={width * 0.9} x={0} y={height * 0.5} delay={3000} />
      <View style={styles.overlay} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#05070e',
    overflow: 'hidden',
    zIndex: -1,
  },
  orb: {
    position: 'absolute',
    // Fallback for native if blur isn't supported easily
    shadowColor: 'transparent', 
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 7, 14, 0.2)',
  }
});