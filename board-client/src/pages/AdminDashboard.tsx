import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { deleteUser, getDashboard } from '../api/admin';
import { getErrorMessage } from '../api/api';
import { useAuth } from '../context/AuthContext';
import type { AdminDashboard as Dashboard, UserInfo } from '../types/admin';

const AdminDashboard = () => {
  const { username } = useAuth();
  const [data, setData] = useState<Dashboard | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    getDashboard()
      .then(setData)
      .catch(err => setError(getErrorMessage(err)));
  };

  useEffect(load, []);

  const handleDelete = async (user: UserInfo) => {
    if (!confirm(`${user.username} 회원을 삭제할까요? 이 회원이 쓴 글도 모두 삭제됩니다.`)) return;
    setMessage('');
    setError('');
    try {
      await deleteUser(user.id);
      setMessage('회원을 삭제했습니다.');
      load();                                  // 다시 불러와 숫자 · 목록 갱신
    } catch (err) {
      setError(getErrorMessage(err));          // 400 "자기 자신은 삭제할 수 없습니다."
    }
  };

  if (!data) return error ? <p className="text-danger">{error}</p> : <p className="text-muted">불러오는 중…</p>;

  return (
    <div className="mx-auto" style={{ width: '80%' }}>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* ① 현황 */}
      <h2 className="mb-4">현황</h2>
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card text-center"><div className="card-body">
            <p className="text-muted mb-1">전체 회원</p>
            <p className="display-6 mb-0">{data.userCount}명</p>
          </div></div>
        </div>
        <div className="col-md-6">
          <div className="card text-center"><div className="card-body">
            <p className="text-muted mb-1">전체 글</p>
            <p className="display-6 mb-0">{data.postCount}개</p>
          </div></div>
        </div>
      </div>

      {/* ② 최근 글 5개 */}
      <h5 className="mb-3">최근 글</h5>
      <table className="table table-hover mb-5">
        <thead className="table-light">
          <tr><th style={{ width: 80 }}>번호</th><th>제목</th><th style={{ width: 120 }}>글쓴이</th><th style={{ width: 200 }}>작성일</th></tr>
        </thead>
        <tbody>
          {data.recentPosts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td><Link to={`/posts/${post.id}`}>{post.title}</Link></td>
              <td>{post.writer}</td>
              <td>{dayjs(post.createdAt).format('YYYY-MM-DD HH:mm')}</td>
            </tr>
          ))}
          {data.recentPosts.length === 0 && (
            <tr><td colSpan={4} className="text-center text-muted">등록된 글이 없습니다.</td></tr>
          )}
        </tbody>
      </table>

      {/* ③ 회원 관리 */}
      <h5 className="mb-3">회원 관리</h5>
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr><th style={{ width: 80 }}>번호</th><th>아이디</th><th style={{ width: 120 }}>권한</th><th style={{ width: 200 }}>가입일</th><th style={{ width: 100 }}>관리</th></tr>
        </thead>
        <tbody>
          {data.users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>
                <span className={`badge ${user.role === 'ADMIN' ? 'text-bg-danger' : 'text-bg-secondary'}`}>{user.role}</span>
              </td>
              <td>{dayjs(user.createdAt).format('YYYY-MM-DD HH:mm')}</td>
              <td>
                {user.username !== username && (   // 자기 자신은 삭제 버튼 없음
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(user)}>삭제</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;