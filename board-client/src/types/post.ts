// 서버 PostResponse와 같은 모양
export interface Post{
    id: number;
    title: string;
    content: string;
    writer: string;
    createdAt: string;
    updatedAt: string;
}

// 검색 유형
export type SearchType = 'title' | 'content' | 'writer';

// 글쓰기, 수정 폼
export interface PostForm{
    title: string;
    content: string;
}