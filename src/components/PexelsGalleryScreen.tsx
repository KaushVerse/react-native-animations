import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  RefreshControl,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { usePexelsImages } from '../hooks/usePexelsImages';
import Icon from './Icon';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 40) / 2; // Adjusted for better spacing

const PexelsGalleryScreen = () => {
  const {
    images,
    loading,
    error,
    refreshImages, // Assuming your hook has a refresh function
    loadMoreImages, // Assuming your hook has a load more function
  } = usePexelsImages();

  const [refreshing, setRefreshing] = React.useState(false);
  const [page, setPage] = React.useState(1);

  // Working pull-to-refresh function
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      // Call your refresh function from the hook
      await refreshImages();
      // Or if your hook doesn't have refresh, you might need to reset data
      // setPage(1);
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  }, [refreshImages]);

  // Load more images when scrolling
  const handleLoadMore = () => {
    if (!loading) {
      setPage(prev => prev + 1);
      loadMoreImages();
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => console.log('Pressed:', item.id)}
    >
      <Image
        source={{ uri: item.src.medium || item.src.small }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.imageOverlay} />
      <View style={styles.cardContent}>
        <View style={styles.photographerContainer}>
          <Icon name="person" size={14} color="#fff" />
          <Text style={styles.photographer} numberOfLines={1}>
            {item.photographer}
          </Text>
        </View>
        <Text style={styles.imageSize}>
          {item.width} × {item.height}
        </Text>
      </View>
      <View style={styles.likeContainer}>
        <Icon name="favorite-border" size={16} color="#fff" />
        <Text style={styles.likeCount}>
          {Math.floor(Math.random() * 100)}{' '}
          {/* Replace with actual likes if available */}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#10B981" />
      </View>
    );
  };

  if (loading && images.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.loadingText}>Loading beautiful images...</Text>
      </View>
    );
  }

  if (error && images.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Icon name="error-outline" size={64} color="#EF4444" />
        <Text style={styles.errorText}>Oops! Something went wrong</Text>
        <Text style={styles.errorSubtext}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={onRefresh}>
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Nature Gallery 🌿</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="search" size={24} color="#111827" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="filter-list" size={24} color="#111827" />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.headerSubtitle}>
          Powered by Pexels • {images.length} images
        </Text>
      </View>

      {/* Image List */}
      <FlatList
        data={images}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#10B981']}
            tintColor="#10B981"
            progressBackgroundColor="#F9FAFB"
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !loading && !error ? (
            <View style={styles.emptyContainer}>
              <Icon name="image-not-supported" size={64} color="#9CA3AF" />
              <Text style={styles.emptyText}>No images found</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default PexelsGalleryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginTop: 16,
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    paddingTop: StatusBar.currentHeight,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 20,
    paddingTop: 8,
  },
  card: {
    width: CARD_WIDTH,
    margin: 6,
    borderRadius: 16,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 180,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  cardContent: {
    padding: 10,
    backgroundColor: '#fff',
  },
  photographerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  photographer: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '600',
    marginLeft: 4,
    flex: 1,
  },
  imageSize: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  likeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  likeCount: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
    marginLeft: 4,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 12,
    fontWeight: '500',
  },
});
