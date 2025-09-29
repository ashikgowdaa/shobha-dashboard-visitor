// ToastContext.tsx
import React, { type ReactNode } from 'react';
import { toast, ToastContainer, type ToastOptions } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContext } from './hooks/ToastContextProvider';

type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastContextType {
    showToast: (message: string, type?: ToastType, options?: ToastOptions) => void;
}




interface Props {
    children: ReactNode;
}

export const ToastProvider: React.FC<Props> = ({ children }) => {
    const showToast = (message: string, type: ToastType = 'success', options?: ToastOptions) => {
        switch (type) {
            case 'success':
                toast.success(message, options);
                break;
            case 'error':
                toast.error(message, options);
                break;
            case 'info':
                toast.info(message, options);
                break;
            case 'warning':
                toast.warning(message, options);
                break;
            default:
                toast(message, options);
        }
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <ToastContainer position="top-right" autoClose={3000} />
        </ToastContext.Provider>
    );
};
