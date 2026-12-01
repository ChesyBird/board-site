import { useState } from 'react';
import { getSuggestions } from '../api/ai';
import { getErrorMessage } from '../api/api';

interface Props {
  title: string;                        // 부모(PostWrite)의 제목
  content: string;                      // 부모의 글내용
  onSelect: (text: string) => void;     // 제안을 클릭하면 부모에게 알림
}

const AiAssistant = ({ title, content, onSelect }: Props) => {
  const [question, setQuestion] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAsk = async () => {
    if (!question.trim()) {
      alert('AI에게 물어볼 내용을 입력하세요.');
      return;
    }
    setLoading(true);                   // 응답 올 때까지 버튼 막기
    setError('');
    setSuggestions([]);
    try {
      setSuggestions(await getSuggestions({ title, content, question }));
    } catch (err) {
      setError('AI 응답 실패 : ' + getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-3">
      <div className="card-header">🤖 AI 글쓰기 도우미</div>
      <div className="card-body">
        <div className="input-group mb-2">
          <input className="form-control" placeholder="예: 도입부를 더 흥미롭게 하려면?"
                 value={question} onChange={e => setQuestion(e.target.value)} />
          <button type="button" className="btn btn-outline-primary"
                  onClick={handleAsk} disabled={loading}>
            {loading ? '생각 중…' : 'AI 제안'}
          </button>
        </div>

        {loading && <p className="text-muted mb-2">AI가 생각하는 중…</p>}
        {error && <p className="text-danger mb-2">{error}</p>}

        <ul className="list-group">
          {suggestions.map((text, i) => (
            <li key={i} className="list-group-item list-group-item-action"
                style={{ cursor: 'pointer' }} onClick={() => onSelect(text)}>
              {text}
            </li>
          ))}
        </ul>
        <div className="form-text">제안을 클릭하면 글내용 끝에 붙습니다.</div>
      </div>
    </div>
  );
};

export default AiAssistant;