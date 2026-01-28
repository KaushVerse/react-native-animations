import React, { useRef } from 'react';
import { Animated, StatusBar, StyleSheet, Text, View } from 'react-native';

const HEADER_HEIGHT = 140;

const DATA = Array.from({ length: 30 }).map((_, i) => ({
  key: String(i),
  title: `Item ${i + 1}`,
  subtitle: 'Sticky Reveal Animation',
}));

const StickyReveal: React.FC = () => {
  const scrollY = useRef(new Animated.Value(0)).current;

  // 🧠 Sticky Reveal logic
  const clampedScroll = Animated.diffClamp(scrollY, 0, HEADER_HEIGHT);

  const headerTranslateY = clampedScroll.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT],
    extrapolate: 'clamp',
  });

  const headerOpacity = clampedScroll.interpolate({
    inputRange: [0, HEADER_HEIGHT / 2, HEADER_HEIGHT],
    outputRange: [1, 0.9, 0.7],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      {/* 🧱 STICKY REVEAL HEADER */}
      <Animated.View
        style={[
          styles.header,
          {
            transform: [{ translateY: headerTranslateY }],
            opacity: headerOpacity,
          },
        ]}
      >
        <Text style={styles.headerTitle}>Sticky Reveal</Text>
        <Text style={styles.headerSubtitle}>
          Scroll down to hide • Scroll up to reveal
        </Text>
      </Animated.View>

      {/* 📜 CONTENT */}
      <Animated.FlatList
        data={DATA}
        keyExtractor={item => item.key}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: HEADER_HEIGHT + 20,
          paddingBottom: 40,
        }}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default StickyReveal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: HEADER_HEIGHT,
    backgroundColor: '#0f172a', // dark navy
    paddingHorizontal: 20,
    paddingBottom: 18,
    justifyContent: 'flex-end',
    zIndex: 1000,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.5,
  },

  headerSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#94a3b8',
  },

  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 18,
    padding: 22,
    borderRadius: 18,

    // Android shadow
    elevation: 8,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },

  cardSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: '#475569',
  },
});
