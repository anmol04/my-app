"use client"

import useToast from "./useToast";
import "./styles.scss";
import ToastContainer from "./ToastContainer";


const Page = () => {
    const { toasts, addToast, removeToast } = useToast();

    return <div className="main-container">
        <button type="button" className="button" onClick={() => addToast({ msg: 'Success', type: 'success' })}>Success</button>
        <button type="button" className="button" onClick={() => addToast({ msg: 'Error', type: 'error' })}>Error</button>
        <button type="button" className="button" onClick={() => addToast({ msg: 'Info', type: 'info' })}>Info</button>
        <button type="button" className="button" onClick={() => addToast({ msg: 'Warning', type: 'warning' })}>Warning</button>

        <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
}

export default Page;