import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// 관리자만 들어갈 수 있는 화면을 감싼다
const AdminRoute = () => {
  const { isLoggedIn, isAdmin } = useAuth();
  // 세션 방식이면 위 줄에 loading도 꺼내고 → if (loading) return null;

  if (!isLoggedIn) return <Navigate to="/login" replace state={{ from: '/admin' }} />;
  if (!isAdmin) {
    return (
      <div className="text-center py-5">
        <h1 className="display-4 text-danger">403</h1>
        <p className="lead">이 페이지에 접근할 권한이 없습니다.</p>
      </div>
    );
  }
  return <Outlet />;
};

export default AdminRoute;