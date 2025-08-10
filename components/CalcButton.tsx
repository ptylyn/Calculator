import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';

interface CalcButtonProps {
  label: string;
  onPress: () => void;
  backgroundColor: string;
  textColor: string;
  style?: object;
  textStyle?: object;
}

const CalcButton: React.FC<CalcButtonProps> = ({
  label,
  onPress,
  backgroundColor,
  textColor,
  style,
  textStyle
}) => {
  const [animation] = useState(new Animated.Value(0)); 

  const handlePressIn = () => {
    Animated.spring(animation, {
      toValue: 1,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(animation, {
      toValue: 0,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const scale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.4], 
  });

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -25], 
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8}
      style={[styles.button, { backgroundColor }, style]}
    >
      <Animated.Text
        style={[
          styles.text,
          { color: textColor },
          textStyle,
          {
            transform: [{ scale }, { translateY }],
          },
        ]}
      >
        {label}
      </Animated.Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default CalcButton;
