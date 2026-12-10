import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({
    isOpen,
    type = 'info', // 'error' | 'info'
    title,
    message,
    onClose,
    autoCloseMs = 4000,
    }) => {
    useEffect(() => {
        if (!isOpen || !autoCloseMs) return;
        const timer = setTimeout(() => {
        onClose?.();
        }, autoCloseMs);
        return () => clearTimeout(timer);
    }, [isOpen, autoCloseMs, onClose]);

    if (!isOpen) return null;

    const isError = type === 'error';

    const styles = isError
        ? {
            wrapper: 'bg-red-50 border-red-300 text-red-900',
            badge: 'bg-red-600 text-white',
            closeBtn: 'text-red-700 hover:bg-red-100',
            icon: '!',
        }
        : {
            wrapper: 'bg-blue-50 border-blue-300 text-blue-900',
            badge: 'bg-blue-600 text-white',
            closeBtn: 'text-blue-700 hover:bg-blue-100',
            icon: 'i',
        };

    return (
        createPortal(
            <div
                className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md pointer-events-auto"
                role="alert"
                aria-live="assertive"
            >
                <div
                    className={`flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg ${styles.wrapper}`}>
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${styles.badge}`}>
                        {styles.icon}
                    </span>
                    <div className="flex-1 text-sm">
                        {title && <p className="font-semibold">{title}</p>}
                        {message && <p className="mt-0.5 leading-snug opacity-90">{message}</p>}
                    </div>
                    <button type="button" onClick={onClose} aria-label="Close notification" className={`rounded p-1 text-sm font-medium transition ${styles.closeBtn}`}>
                    ✕
                    </button>
                </div>
            </div>
    ),document.body);
};

export default Modal;