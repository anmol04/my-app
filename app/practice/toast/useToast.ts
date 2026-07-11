import { useState } from "react";
import { Toast } from "./toast.types";


const useToast = () => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const removeToast = (id: string) => {
        setToasts(prev => {
            const toast = prev.find(t => t.id === id);

            if (toast?.timeoutId) {
                clearTimeout(toast.timeoutId);
            }

            return prev.filter(t => t.id !== id);
        });
    }

    const addToast = (toast: Omit<Toast, 'id'>) => {
        const id = crypto.randomUUID();

        const newToast = {
            id,
            duration: 3000,
            ...toast
        }

        newToast.timeoutId = setTimeout(() => {
            removeToast(id);
        }, newToast.duration);

        setToasts(prev => ([...prev, newToast]));
    }

    return { toasts, removeToast, addToast };

};

export default useToast;