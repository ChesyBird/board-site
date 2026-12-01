import type { Post } from './post';

// 서버 UserResponse
export interface UserInfo {
  id: number;
  username: string;
  role: string;
  createdAt: string;
}

// 서버 AdminDashboardResponse
export interface AdminDashboard {
  userCount: number;
  postCount: number;
  recentPosts: Post[];
  users: UserInfo[];
}