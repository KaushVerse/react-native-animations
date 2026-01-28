import React, { useRef } from 'react';
import { Animated, StatusBar, StyleSheet, Text, View } from 'react-native';

const HEADER_MAX_HEIGHT = 160;
const HEADER_MIN_HEIGHT = 70;
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

const DATA = Array.from({ length: 30 }).map((_, i) => ({
  key: String(i),
  title: `Item ${i + 1}`,
}));

const StickyHeader: React.FC = () => {
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [0, -HEADER_SCROLL_DISTANCE],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [1, 0.85, 0.6],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e1b4b" />

      {/* 🧱 STICKY HEADER */}
      <Animated.View
        style={[
          styles.header,
          {
            transform: [{ translateY: headerTranslateY }],
            opacity: headerOpacity,
          },
        ]}
      >
        <Text style={styles.headerTitle}>Sticky Header</Text>
        <Text style={styles.headerSubtitle}>Smooth • Clean • Modern</Text>
      </Animated.View>

      {/* 📜 CONTENT */}
      <Animated.FlatList
        data={DATA}
        keyExtractor={item => item.key}
        contentContainerStyle={{
          paddingTop: HEADER_MAX_HEIGHT + 10,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>Clean UI • Smooth Animation</Text>
          </View>
        )}
      />
    </View>
  );
};

export default StickyHeader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9', // soft gray
  },

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: HEADER_MAX_HEIGHT,
    backgroundColor: '#1e1b4b', // deep indigo
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 18,
    zIndex: 1000,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  headerSubtitle: {
    color: '#c7d2fe',
    fontSize: 14,
    marginTop: 4,
  },

  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 18,
    padding: 22,
    borderRadius: 18,

    elevation: 8,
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
    fontSize: 13,
    marginTop: 6,
    color: '#475569',
  },
});
