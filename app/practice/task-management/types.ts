export type Status = 'todo' | 'inprogress' | 'done';

export interface Task {
    id: string;
    title: string;
    note: string;
    status: Status;
}