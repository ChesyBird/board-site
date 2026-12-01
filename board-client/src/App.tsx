import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./layouts/Header"
import Home from "./pages/Home"
import PostList from "./pages/PostList"
import PostDetail from "./pages/PostDetail"
import Signup from "./pages/Signup"
import AuthProvider from "./context/AuthProvider"
import Login from "./pages/Login"
import PrivateRoute from "./components/PrivateRoute"
import PostWrite from "./pages/PostWrite"
import AdminRoute from "./components/AdminRoute"
import AdminDashboard from "./pages/AdminDashboard"

function App() {


  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <main className="container pb-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<PostList />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* 로그인 필요 */}
            <Route element={<PrivateRoute />}>
              <Route path="/posts/new" element={<PostWrite />} />
              <Route path="/posts/:id/edit" element={<PostWrite />} />
            </Route>

            {/* 관리자만 */}
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>
            
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
