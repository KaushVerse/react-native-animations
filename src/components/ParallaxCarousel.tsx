import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  Animated,
  FlatList,
} from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.76;
const ITEM_HEIGHT = ITEM_WIDTH * 1.47;

const images = [
  'https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg',
  'https://images.pexels.com/photos/34950/pexels-photo.jpg',
  'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg',
];

const data = images.map((image, index) => ({
  key: String(index),
  photo: image,
  avatar_url: `https://randomuser.me/api/portraits/women/${Math.floor(
    Math.random() * 40,
  )}.jpg`,
}));

const ParallaxCarousel = () => {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <Animated.FlatList
      data={data}
      keyExtractor={item => item.key}
      horizontal
      showsHorizontalScrollIndicator={false}
      pagingEnabled
      decelerationRate="fast"
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: true },
      )}
      renderItem={({ item, index }) => {
        const inputRange = [
          (index - 1) * width,
          index * width,
          (index + 1) * width,
        ];

        const translateX = scrollX.interpolate({
          inputRange,
          outputRange: [-width * 0.7, 0, width * 0.7],
        });

        return (
          <View
            style={{
              width: width,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                borderRadius: 18,
                elevation: 10,
                padding: 12,
                backgroundColor: 'white',
              }}
            >
              <View
                style={{
                  width: ITEM_WIDTH,
                  height: ITEM_HEIGHT,
                  overflow: 'hidden',
                  alignItems: 'center',
                  borderRadius: 14,
                }}
              >
                <Animated.Image
                  source={{ uri: item.photo }}
                  style={[
                    { transform: [{ translateX }] },
                    {
                      width: ITEM_WIDTH * 1.4,
                      height: ITEM_HEIGHT,
                      resizeMode: 'cover',
                    },
                  ]}
                />
              </View>

              <Image
                source={{ uri: item.avatar_url }}
                style={{
                  width: 60,
                  height: 60,
                  resizeMode: 'cover',
                  borderRadius: 60 / 2,
                  borderWidth: 6,
                  borderColor: 'white',
                  position: 'absolute',
                  bottom: -30,
                  right: 60,
                }}
              />
            </View>
          </View>
        );
      }}
    />
  );
};

export default ParallaxCarousel;
