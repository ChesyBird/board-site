import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Post } from "../types/post";
import { deletePost, getPost } from "../api/post";
import { getErrorMessage } from "../api/api";
import dayjs from "dayjs";
import { useAuth } from "../context/AuthContext";


const PostDetail = () => {

    const { id } = useParams();                 // /posts/3 → "3"
    const [post, setPost] = useState<Post | null>(null);
    const [error, setError] = useState('');
    const { username, isAdmin } = useAuth();
    const navigate = useNavigate();
    

    useEffect(() => {
    getPost(Number(id)) // 문자를 숫자형으로 변환
      .then(setPost)
      .catch(err => setError(getErrorMessage(err)));   // 없는 글 → "not found: 3"
    }, [id]);

    const handleDelete = async () => {
        if (!post || !confirm('정말 삭제할까요?')) return;
        try {
        await deletePost(post.id);
        alert('삭제되었습니다.');
        navigate('/posts', { replace: true });
        } catch (err) {
        alert(getErrorMessage(err));            // 403 "본인이 쓴 글만 …"
        }
    };

    if (error) return <p className="text-danger">{error}</p>;
    if (!post) return <p className="text-muted">불러오는 중…</p>;

    const isWriter = username === post.writer;  // 본인 글인가?

    return(
        <div className="mx-auto" style={{ maxWidth: '640' }}>
        <article className="border rounded p-4">
            <header className="mb-4">
            <h2 className="fw-bolder mb-1">{post.title}</h2>
            <div className="text-muted fst-italic">
                {post.writer} . {dayjs(post.createdAt).format('YYYY-MM-DD HH:mm')}
            </div>
            </header>
            <section className="mb-5">
                <p className="fs-5" style={{ whiteSpace: 'pre-line' }}>{post.content}</p>
            </section>

            <Link to="/posts" className="btn btn-secondary btn-sm me-1">목록</Link>
           
            {isWriter && (
                <>
                    <Link to={`/posts/${post.id}/edit`} className="btn btn-primary btn-sm me-1">수정</Link>
                </>
            )}
            {/* 삭제 : 본인 또는 관리자 */}
            {(isWriter || isAdmin) && (
                <button className="btn btn-danger btn-sm" onClick={handleDelete}>삭제</button>
            )}
        </article>
        </div>
    )
}

export default PostDetail;