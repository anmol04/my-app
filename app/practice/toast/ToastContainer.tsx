import Toast from "./Toast";
import { Toast as ToastType } from "./toast.types";

interface Props {
    toasts: ToastType[];
    removeToast: (id: string) => void;
}

const ToastContainer: React.FC<Props> = ({toasts, removeToast}) => {
    return <div className="toast-container">
        {toasts.map(toast => <Toast key={toast.id} toast={toast} onClose={removeToast}/>)}
    </div>
};

export default ToastContainer;