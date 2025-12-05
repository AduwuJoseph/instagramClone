export interface User {
  id: string;
  username: string;
  fullName: string;
  profilePicture: string;
  email: string;
  bio?: string;
  followers: number;
  following: number;
  posts: number;
  isFollowing?: boolean;
  isVerified?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: Comment[];
  timestamp: Date;
  isLiked: boolean;
  location?: string;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  text: string;
  timestamp: Date;
  likes: number;
  isLiked: boolean;
}

export interface Story {
  id: string;
  userId: string;
  user: User;
  imageUrl: string;
  timestamp: Date;
  isViewed: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Profile: { userId: string };
  PostDetail: { postId: string };
  EditProfile: undefined;
  Camera: undefined;
  Search: undefined;
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Camera: undefined;
  Activity: undefined;
  Profile: undefined;
};