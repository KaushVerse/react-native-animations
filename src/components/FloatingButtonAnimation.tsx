import React, { useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

const FloatingButtonAnimation: React.FC = () => {
  const [open, setOpen] = useState(false);

  const anim1 = useRef(new Animated.Value(0)).current;
  const anim2 = useRef(new Animated.Value(0)).current;
  const anim3 = useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    if (!open) {
      Animated.stagger(80, [
        Animated.spring(anim1, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.spring(anim2, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.spring(anim3, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(anim1, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(anim2, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(anim3, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
    setOpen(!open);
  };

  const getStyle = (anim: Animated.Value, y: number) => ({
    transform: [
      {
        translateY: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -y],
        }),
      },
      {
        scale: anim,
      },
    ],
    opacity: anim,
  });

  return (
    <View style={styles.container}>
      {/* Button 3 */}
      <Animated.View style={[styles.subButton, getStyle(anim3, 180)]}>
        <TouchableOpacity activeOpacity={0.8}>
          <View style={styles.subInner}>
            <Text style={styles.text}>C</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      {/* Button 2 */}
      <Animated.View style={[styles.subButton, getStyle(anim2, 120)]}>
        <TouchableOpacity activeOpacity={0.8}>
          <View style={styles.subInner}>
            <Text style={styles.text}>B</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      {/* Button 1 */}
      <Animated.View style={[styles.subButton, getStyle(anim1, 60)]}>
        <TouchableOpacity activeOpacity={0.8}>
          <View style={styles.subInner}>
            <Text style={styles.text}>A</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      {/* Main Floating Button */}
      <TouchableOpacity activeOpacity={0.8} onPress={toggleMenu}>
        <View style={styles.mainButton}>
          <Text style={styles.text}>{open ? '×' : '+'}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default FloatingButtonAnimation;
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    alignItems: 'center',
  },
  mainButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f00',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
  subButton: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  subInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
});
