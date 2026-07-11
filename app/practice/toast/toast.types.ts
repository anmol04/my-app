export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
    id: string;
    msg: string;
    type: ToastType;
    duration?: number;
    timeoutId?: ReturnType<typeof setTimeout>;
}

