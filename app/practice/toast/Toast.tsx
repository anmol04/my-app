import { Toast as ToastType } from "./toast.types";

interface Props {
    toast: ToastType;
    onClose: (id: string) => void;
}

const Toast: React.FC<Props> = ({toast, onClose}) => {
    return <div className={`toast toast-${toast.type}`}>
        <span>{toast.msg}</span>
        <button type="button" onClick={() => onClose(toast.id)}>x</button>
    </div>
};

export default Toast;