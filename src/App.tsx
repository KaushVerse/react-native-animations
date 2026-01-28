import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import ScrollYAnimation from './components/ScrollYAnimation';
import StickyHeader from './components/StickyHeader';
import StickyReveal from './components/StickyReveal';
import HorizontalBgAnimation from './components/HorizontalBgAnimation';
import PexelsGalleryScreen from './components/PexelsGalleryScreen';
import FloatingButtonAnimation from './components/FloatingButtonAnimation';
import ParallaxCarousel from './components/ParallaxCarousel';

const App = () => {
  const BG_IMAGE =
    'https://images.pexels.com/photos/8409851/pexels-photo-8409851.jpeg';
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Image
        source={{ uri: BG_IMAGE }}
        blurRadius={20}
        style={StyleSheet.absoluteFillObject}
      />
      <ScrollYAnimation />
      {/* <StickyHeader />*/}
      {/* <StickyReveal />*/}
      {/*<HorizontalBgAnimation />*/}
      {/* <PexelsGalleryScreen />*/}
      {/*<FloatingButtonAnimation/>*/}
      {/*<ParallaxCarousel />*/}
    </View>
  );
};

export default App;
