import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleLike } from '../store/postsSlice';
import { Post } from '../types';
import StoryList from '../components/StoryList';
import PostCard from '../components/PostCard';

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const { posts } = useSelector((state: RootState) => state.posts);
  const dispatch = useDispatch();

  const handleLike = (postId: string) => {
    dispatch(toggleLike(postId));
  };

  const renderPost = ({ item }: { item: Post }) => (
    <PostCard post={item} onLike={handleLike} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Instagram</Text>
        <TouchableOpacity style={styles.messagesButton}>
          <Text style={styles.messagesIcon}>✉️</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<StoryList />}
        showsVerticalScrollIndicator={false}
        style={styles.feed}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  messagesButton: {
    padding: 8,
  },
  messagesIcon: {
    fontSize: 24,
  },
  feed: {
    flex: 1,
  },
});

export default HomeScreen;