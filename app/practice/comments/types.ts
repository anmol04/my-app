export type CommentId = string;

export interface Page<T> {
    items: T[];
    nextCursor: string | null;
}

export interface Comment {
    id: CommentId;
    parentId: CommentId | null;
    content: string;
    author: string;
    likes: number;
    likedByMe: boolean;
    createdAt: string;
    replyCount: number;
}

export interface CommentStore {
    byId: Record<CommentId, Comment>;
    childrenByParent: Record<CommentId | 'root', CommentId[]>;
}