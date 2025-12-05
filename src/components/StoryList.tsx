import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { mockStories, currentUser } from '../utils/mockData';

const StoryList: React.FC = () => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        {/* Your Story */}
        <TouchableOpacity style={styles.storyContainer}>
          <View style={styles.yourStoryContainer}>
            <Image source={{ uri: currentUser.profilePicture }} style={styles.yourStoryImage} />
            <View style={styles.addButton}>
              <Text style={styles.addIcon}>+</Text>
            </View>
          </View>
          <Text style={styles.storyLabel}>Your Story</Text>
        </TouchableOpacity>

        {/* Other Stories */}
        {mockStories.map((story) => (
          <TouchableOpacity key={story.id} style={styles.storyContainer}>
            <View style={[styles.storyRing, story.isViewed ? styles.viewedRing : styles.unviewedRing]}>
              <Image source={{ uri: story.imageUrl }} style={styles.storyImage} />
            </View>
            <Text style={styles.storyLabel} numberOfLines={1}>
              {story.user.username}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  storyContainer: {
    alignItems: 'center',
    marginRight: 16,
    width: 70,
  },
  yourStoryContainer: {
    position: 'relative',
  },
  yourStoryImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0095f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  addIcon: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  storyRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  unviewedRing: {
    borderColor: '#ff3040',
  },
  viewedRing: {
    borderColor: '#666',
  },
  storyImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  storyLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default StoryList;