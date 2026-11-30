import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./layouts/Header"
import Home from "./pages/Home"
import PostList from "./pages/PostList"
import PostDetail from "./pages/PostDetail"
import Signup from "./pages/Signup"
import AuthProvider from "./context/AuthProvider"
import Login from "./pages/Login"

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
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
