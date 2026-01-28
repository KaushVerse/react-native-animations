import {
  Animated,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import { faker } from '@faker-js/faker';

const DATA = [...Array(30).keys()].map((_, i) => {
  const gender = faker.helpers.arrayElement(['men', 'women']);

  return {
    key: faker.string.uuid(),
    image: `https://randomuser.me/api/portraits/${gender}/${faker.number.int({
      min: 0,
      max: 99,
    })}.jpg`,
    username: faker.internet.username(),
    jobTitle: faker.person.jobTitle(),
    email: faker.internet.email(),
  };
});

const SPACING = 20;
const AVATAR_SIZE = 72;
const ITEM_SIZE = AVATAR_SIZE + SPACING * 3;

const ScrollYAnimation = () => {
  const scrollY = React.useRef(new Animated.Value(0)).current;

  return (
    <Animated.FlatList
      data={DATA}
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: true },
      )}
      keyExtractor={item => item.key}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        padding: SPACING,
        paddingTop: (StatusBar.currentHeight || 42) + SPACING,
      }}
      renderItem={({ item, index }) => {
        const inputRange = [-1, 0, ITEM_SIZE * index, ITEM_SIZE * (index + 2)];

        const opacityInputRange = [
          -1,
          0,
          ITEM_SIZE * index,
          ITEM_SIZE * (index + 2),
        ];

        const scale = scrollY.interpolate({
          inputRange,
          outputRange: [1, 1, 1, 0],
        });

        const opacity = scrollY.interpolate({
          inputRange: opacityInputRange,
          outputRange: [1, 1, 1, 0],
        });
        return (
          // SHADOW WRAPPER
          <Animated.View
            style={[styles.shadowWrapper, { transform: [{ scale }], opacity }]}
          >
            {/* CARD */}
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.avatar} />

              <View style={{ flex: 1 }}>
                <Text style={styles.username} numberOfLines={1}>
                  {item.username}
                </Text>
                <Text style={styles.job} numberOfLines={1}>
                  {item.jobTitle}
                </Text>
                <Text style={styles.email} numberOfLines={1}>
                  {item.email}
                </Text>
              </View>
            </View>
          </Animated.View>
        );
      }}
    />
  );
};

export default ScrollYAnimation;

const styles = StyleSheet.create({
  shadowWrapper: {
    marginBottom: SPACING,
    borderRadius: 16,

    // ANDROID SHADOW
    elevation: 10,

    // iOS SHADOW
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },

  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    marginRight: SPACING,
  },

  username: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },

  job: {
    fontSize: 15,
    marginTop: 2,
    color: '#555',
  },

  email: {
    fontSize: 13,
    marginTop: 4,
    color: '#0077cc',
  },
});
