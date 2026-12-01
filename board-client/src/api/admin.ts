import api from './api';
import type { AdminDashboard } from '../types/admin';

// 관리자 홈 — GET /api/admin/dashboard (ADMIN 토큰)
export async function getDashboard(): Promise<AdminDashboard> {
  const response = await api.get<AdminDashboard>('/admin/dashboard');
  return response.data;
}

// 회원 삭제 — DELETE /api/admin/users/{id}
export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/admin/users/${id}`);
}