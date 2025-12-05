import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { addPost } from '../store/postsSlice';
import { Post } from '../types';

const { width, height } = Dimensions.get('window');

const CameraScreen: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [showPostComposer, setShowPostComposer] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  // Mock gallery images
  const galleryImages = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
  ];

  const handleImageSelect = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setShowPostComposer(true);
  };

  const handleTakePhoto = () => {
    // In a real app, this would open the camera
    Alert.alert(
      'Camera',
      'Camera functionality would be implemented using react-native-image-picker or expo-camera',
      [
        {
          text: 'Use Mock Photo',
          onPress: () => {
            const mockPhoto = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop';
            setSelectedImage(mockPhoto);
            setShowPostComposer(true);
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handlePost = () => {
    if (!selectedImage || !user) return;

    const newPost: Post = {
      id: Date.now().toString(),
      userId: user.id,
      user: user,
      imageUrl: selectedImage,
      caption: caption,
      likes: 0,
      comments: [],
      timestamp: new Date(),
      isLiked: false,
    };

    dispatch(addPost(newPost));
    
    // Reset state
    setSelectedImage(null);
    setCaption('');
    setShowPostComposer(false);
    
    Alert.alert('Success', 'Your post has been shared!');
  };

  const handleCancel = () => {
    setSelectedImage(null);
    setCaption('');
    setShowPostComposer(false);
  };

  if (showPostComposer && selectedImage) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleCancel}>
            <Text style={styles.headerButton}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Post</Text>
          <TouchableOpacity onPress={handlePost}>
            <Text style={[styles.headerButton, styles.shareButton]}>Share</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.composerContainer}>
          <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
          
          <View style={styles.captionSection}>
            <Image source={{ uri: user?.profilePicture }} style={styles.userAvatar} />
            <TextInput
              style={styles.captionInput}
              placeholder="Write a caption..."
              placeholderTextColor="#666"
              value={caption}
              onChangeText={setCaption}
              multiline
              maxLength={2200}
            />
          </View>

          <View style={styles.optionsSection}>
            <TouchableOpacity style={styles.optionItem}>
              <Text style={styles.optionLabel}>Tag People</Text>
              <Text style={styles.optionArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionItem}>
              <Text style={styles.optionLabel}>Add Location</Text>
              <Text style={styles.optionArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionItem}>
              <Text style={styles.optionLabel}>Also post to</Text>
              <Text style={styles.optionArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Camera</Text>
      </View>

      <View style={styles.cameraContainer}>
        <View style={styles.mockCamera}>
          <Text style={styles.cameraText}>📷</Text>
          <Text style={styles.cameraSubtext}>Camera Preview</Text>
          <Text style={styles.cameraNote}>
            In a real app, this would show the camera feed
          </Text>
        </View>

        <View style={styles.cameraControls}>
          <TouchableOpacity style={styles.galleryButton}>
            <Text style={styles.controlIcon}>🖼️</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.captureButton} onPress={handleTakePhoto}>
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.flipButton}>
            <Text style={styles.controlIcon}>🔄</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.gallerySection}>
        <Text style={styles.galleryTitle}>Recent Photos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {galleryImages.map((imageUrl, index) => (
            <TouchableOpacity
              key={index}
              style={styles.galleryItem}
              onPress={() => handleImageSelect(imageUrl)}>
              <Image source={{ uri: imageUrl }} style={styles.galleryImage} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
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
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerButton: {
    color: '#0095f6',
    fontSize: 16,
  },
  shareButton: {
    fontWeight: 'bold',
  },
  cameraContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  mockCamera: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111',
    margin: 20,
    borderRadius: 12,
  },
  cameraText: {
    fontSize: 48,
    marginBottom: 16,
  },
  cameraSubtext: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 8,
  },
  cameraNote: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  galleryButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#000',
  },
  flipButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlIcon: {
    fontSize: 24,
  },
  gallerySection: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  galleryTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  galleryItem: {
    marginLeft: 16,
  },
  galleryImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  composerContainer: {
    flex: 1,
  },
  selectedImage: {
    width: width,
    height: width,
    resizeMode: 'cover',
  },
  captionSection: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  captionInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    maxHeight: 100,
  },
  optionsSection: {
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  optionLabel: {
    color: '#fff',
    fontSize: 16,
  },
  optionArrow: {
    color: '#666',
    fontSize: 18,
  },
});

export default CameraScreen;