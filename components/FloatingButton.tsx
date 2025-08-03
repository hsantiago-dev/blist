import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';

interface FloatingButtonProps {
  addPress: () => void;
}

export function FloatingButton({ addPress } : FloatingButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const animation = React.useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    const toValue = isOpen ? 0 : 1;
    
    Animated.spring(animation, {
      toValue,
      friction: 5,
      useNativeDriver: true,
    }).start();
    
    setIsOpen(!isOpen);
  };

  const rotation = {
    transform: [
      {
        rotate: animation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '45deg'],
        }),
      },
    ],
  };

  const opacity = {
    opacity: animation.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, 0, 1],
    }),
  };

  return (
    <View style={styles.container}>
      {/* Opção 1 */}
      <Animated.View style={[styles.button, styles.secondary, styles.option1, opacity]}>
        <TouchableOpacity 
          onPress={() => {
            addPress();
            toggleMenu();
          }}
        >
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>
      </Animated.View>

      {/* Opção 2 */}
      <Animated.View style={[styles.button, styles.secondary, styles.option2, opacity]}>
        <TouchableOpacity
          onPress={() => {
            toggleMenu();
          }}
        >
          <Ionicons name="create" size={24} color="#FFF" />
        </TouchableOpacity>
      </Animated.View>

      {/* Opção 3 */}
      <Animated.View style={[styles.button, styles.secondary, styles.option3, opacity]}>
        <TouchableOpacity
          onPress={() => {
            toggleMenu();
          }}
        >
          <Ionicons name="share" size={24} color="#FFF" />
        </TouchableOpacity>
      </Animated.View>

      {/* Botão principal */}
      <Animated.View style={[styles.button, styles.menu, rotation]}>
        <TouchableOpacity onPress={toggleMenu}>
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menu: {
    backgroundColor: '#4c5979',
  },
  secondary: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3a506b',
  },
  option1: {
    backgroundColor: '#ff987c',
    transform: [
      { translateX: -50 },
      { translateY: -50 },
    ],
  },
  option2: {
    transform: [
      { translateX: 0 },
      { translateY: -70 },
    ],
  },
  option3: {
    transform: [
      { translateX: 50 },
      { translateY: -50 },
    ],
  },
  // option1: {
  //   transform: [
  //     { translateX: -50 },
  //     { translateY: -50 },
  //   ],
  // },
  // option2: {
  //   transform: [
  //     { translateX: -70 },
  //     { translateY: 0 },
  //   ],
  // },
  // option3: {
  //   transform: [
  //     { translateX: -50 },
  //     { translateY: 50 },
  //   ],
  // },
});