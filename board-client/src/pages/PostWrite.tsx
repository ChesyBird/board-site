import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPost, getPost, updatePost } from '../api/post';
import { getErrorMessage } from '../api/api';
import type { PostForm } from '../types/post';
import AiAssistant from '../components/AiAssistant';

const PostWrite = () => {
  const { id } = useParams();
  const isEdit = id !== undefined;
  const navigate = useNavigate();
  const [form, setForm] = useState<PostForm>({ title: '', content: '' });  // 입력값
  const [saving, setSaving] = useState(false);    // 저장 중이면 true → 등록 버튼 막기

  // 추가 — 수정이면 기존 글을 불러와 폼에 채운다
  useEffect(() => {
    if (!isEdit) return;                          // 글쓰기면 불러올 글이 없다
    getPost(Number(id))                           // 주소의 id는 문자열 → 숫자로
      .then(post => setForm({ title: post.title, content: post.content }));
  }, [id, isEdit]);

  // input · textarea 둘 다 이 함수 하나로 — name(title · content)으로 칸 구분
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // 추가 (AI) — 제안 클릭 → 글내용 끝에 붙이기 (빈 줄 하나 띄우고)
  const appendContent = (text: string) => {
    setForm(prev => ({
      ...prev,
      content: prev.content ? `${prev.content}\n\n${text}` : text,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      alert('제목을 입력하세요.');
      return;
    }
    setSaving(true);
    try {
      if (isEdit) {                               // 추가 — 수정
        await updatePost(Number(id), form);       // PUT /api/posts/{id}
        alert('수정되었습니다.');
        navigate(`/posts/${id}`, { replace: true });
      } else {                                    // 10-3 글쓰기 그대로
        const saved = await createPost(form);     // POST /api/posts
        alert('등록되었습니다.');
        navigate(`/posts/${saved.id}`, { replace: true });
      }
    } catch (err) {
      alert(getErrorMessage(err));                // 남의 글이면 403 문구
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: 640 }}>
      <h2 className="mb-4">{isEdit ? '글 수정' : '글쓰기'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">제목</label>
          <input id="title" name="title" className="form-control"
                 value={form.title} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="content" className="form-label">글내용</label>
          <textarea id="content" name="content" className="form-control" rows={8}
                    value={form.content} onChange={handleChange} />
        </div>

        {/* 추가 (AI) — 글내용 아래, 버튼 위 */}
        <AiAssistant title={form.title} content={form.content} onSelect={appendContent} />

        <button type="submit" className="btn btn-primary me-1" disabled={saving}>
          {isEdit ? '수정' : '등록'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>취소</button>
      </form>
    </div>
  );
};

export default PostWrite;