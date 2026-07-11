import { CommentId, Page } from "./types";

export const fetchCommentsPage = async (postId: string, parentId: CommentId | null = '', cursor: string | null = ''): Promise<Page> => {
    const res = await fetch(`/api/comments?postId=${postId}&parentId=${parentId}&cursor=${cursor}`);
    return res.json();
}

export const likeComment = async (id: CommentId) => {
    await fetch(`/api/comments/${id}/like`, { method: 'POST' });
}